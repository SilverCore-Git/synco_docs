# 15 — E2EE v5, chiffrement post-quantique

| | |
|---|---|
| **Date** | 2026-12-29 |
| **Public** | Développeurs et personnes chargées de la sécurité |
| **Sources** | Code des branches `feat/pq-v5-p6` : `synco_app` `568dd2e8`, `synco_api` `bf2839f`, `synco_ai_runtime` `58311ea` |
| **Statut** | Code écrit et testé. Pas encore audité par un tiers. Activation par réglages du serveur |

La v5 remplace les clés RSA et ECDSA de chaque compte par des clés conçues pour résister à un ordinateur quantique :
ML-KEM pour le chiffrement, ML-DSA pour les signatures. Elle garde l'architecture multi-appareil de la
[v4](./13-e2ee-v4-multi-appareil.md). Ce chapitre explique les choix, renvoie au code, et dit ce que la v5 ne protège
pas.

> **Attention :** la v5 dépend de réglages du serveur. Tant que `E2EE_V5` n'est pas à `on`, aucun compte v5 n'est créé.
> Tant que la date `E2EE_V5_MIGRATION_OPENS_AT` n'est pas atteinte, aucun compte existant ne migre. Ce chapitre décrit
> le code, pas l'état d'un serveur donné.

## Pourquoi changer de clés maintenant ?

RSA, ECDSA et ECDH reposent sur des problèmes qu'un ordinateur quantique assez puissant résoudrait. Personne n'en
dispose aujourd'hui, à la connaissance publique. Mais un attaquant peut **enregistrer maintenant et déchiffrer plus
tard** : une copie de clé de salon scellée en RSA et volée aujourd'hui serait ouverte ce jour-là, avec tous les messages
qu'elle protège.

AES-256 et SHA-256 ne sont pas remis en cause : les contenus restent chiffrés en AES-256-GCM. Seuls changent le scellé
des clés et les signatures.

## Quels algorithmes, et pour quoi ?

| Usage | Avant | v5 |
|---|---|---|
| Sceller une clé pour un membre | RSA-OAEP 4096 | ML-KEM-1024 (FIPS 203), scellé `pq1` |
| Signer au nom du compte (certificats, enveloppes de clés, transitions, preuves) | ECDSA P-256 | ML-DSA-87 (FIPS 204) |
| Signer les messages | ECDSA P-256, clé du compte | ML-DSA-44, une clé par appareil |
| Envoyer la clé de compte à un appareil | ECDH P-256 | ML-KEM-1024, scellé `pq1` |
| Clé d'un appel privé ou d'une session éphémère | ECDH P-256 ou RSA-OAEP | ML-KEM-1024 éphémère, échange `kx2` |
| Déléguer des clés au runtime Synco AI | ECDH P-256 | ML-KEM-1024, enveloppe `srd2` |

- **Les niveaux les plus élevés pour les clés durables.** ML-KEM-1024 et ML-DSA-87 sont de catégorie 5. Ils servent
  rarement : leur taille coûte peu.
- **Une clé plus petite pour les messages.** Une signature ML-DSA-87 fait 4 627 octets, une ML-DSA-44 2 420. Chaque
  message en porte une.
- **Pas d'hybride.** ML-KEM est utilisé seul, sans clé classique à côté. C'est un choix : une faille de ML-KEM ne serait
  pas rattrapée par une seconde couche.
- **Une bibliothèque tierce.** WebCrypto ne suffit pas sur toutes les plateformes : l'app et l'API utilisent
  `@noble/post-quantum`, version figée ; le runtime utilise les crates `ml-kem` et `ml-dsa`. Ni noble ni la crate
  `ml-dsa` n'ont fait l'objet d'un audit indépendant connu à cette date. Des vecteurs officiels du NIST et des essais
  croisés entre les trois dépôts tournent en intégration continue.

Code : [`pqKem.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/pqKem.ts), [`pqSig.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/pqSig.ts),
[`pqSig.ts` de l'API](https://github.com/SilverCore-Git/synco_api/blob/main/src/utils/pqSig.ts).

## Le scellé pq1 : une clé liée à son contexte

Une clé scellée commence par `pq1:`. Le secret ML-KEM donne, par HKDF-SHA-256, une clé AES-256-GCM qui chiffre la clé à
transmettre. Le contexte (par exemple `thread:<id>`) et la version sont authentifiés avec elle : une copie déplacée vers
un autre salon, ou présentée sous une autre version, ne s'ouvre pas. RSA-OAEP ne le garantissait pas.

L'algorithme suit toujours la clé du **destinataire**. Un compte v5 scelle encore en RSA pour un membre qui n'a pas
migré, faute de quoi celui-ci ne pourrait plus rien lire.

## Où sont les clés privées ?

Une clé ML-KEM ou ML-DSA vient d'une petite graine aléatoire. Les graines du compte sont scellées par la clé de compte
(AK), comme les clés privées en v4, et le serveur ne garde que ces scellés.

Un `CryptoKey` RSA non extractible protégeait la clé privée d'une injection de code dans la page. WebCrypto n'offre pas
l'équivalent partout pour ML-KEM. Synco place donc les graines dans un **Worker de clé**, un fil d'exécution séparé de la
page. La page peut lui demander d'ouvrir un scellé ou de signer ; aucune réponse ne contient une graine en clair.

Une graine chargée ne ressort que scellée, et seulement lors d'un renouvellement de l'identité, où elle rejoint l'archive
des anciennes clés. Le Worker exige alors une preuve : l'appelant doit savoir ouvrir, avec la clé de compte actuelle, tout
ce qui va sortir. Un script qui choisirait lui-même la clé de sortie n'obtient rien.

**Limite.** Une injection de code dans la page peut toujours **utiliser** les clés tant que la session est ouverte :
ouvrir des scellés, signer, y compris faire certifier une clé de messages à elle. Elle peut aussi attendre que
l'utilisateur confirme une opération sensible, moment où la clé de compte passe par la page. Le Worker l'empêche d'emporter
les graines par une simple demande ; il ne remplace pas la protection contre l'injection. Deux graines passent brièvement par la page puis sont effacées : celle de l'appareil, le
temps d'ouvrir la clé de compte, et celle d'un appel ou d'une session éphémère.

Code : [`kemKeyCore.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/kemKeyCore.ts), [`kemKey.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/kemKey.ts).

## Comment les messages sont-ils signés ?

Chaque appareil a sa clé de messages ML-DSA-44. L'identité du compte la certifie (`mkc1`), et chaque message cite le
certificat.

- Un message de salon v5 (`m4`, ou `m5` s'il est rédigé par l'IA) est chiffré avec la clé du salon.
- Un message privé v5 (`d4`, `d5`) est chiffré avec la **clé de conversation**, et non plus avec une clé par message.
- La signature couvre le salon ou les deux participants, l'expéditeur, l'identifiant du message et sa révision.
- Un message v5 dont la signature ou le certificat ne se vérifie pas n'est pas affiché.

Retirer un appareil révoque sa clé de messages. Ses messages antérieurs restent vérifiés, d'après les dates du serveur :
un serveur malveillant pourrait mentir sur ces dates.

Code : [`msgV5.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/msgV5.ts), [`msgV5Reader.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/msgV5Reader.ts).

## Que deviennent les appareils et la récupération ?

Chaque appareil a une paire ML-KEM-1024. Relier un nouvel appareil passe par une clé éphémère ML-KEM **et** un secret de
256 bits contenu dans le QR code, que le serveur ne voit pas : il faudrait casser les deux pour lire la clé de compte.

La clé de récupération reste un secret symétrique de 256 bits : elle n'était pas menacée. Le code PIN de récupération,
facultatif, garde un échange sur courbe P-256 (voir [les risques](#quels-risques-restent)).

## Comment un compte passe-t-il en v5 ?

La migration est une rotation d'identité : l'appareil crée une nouvelle clé de compte et une nouvelle identité.
L'ancienne identité signe la **transition** vers la nouvelle. Les correspondants qui avaient épinglé l'ancienne clé
suivent cette signature et n'ont pas d'alerte. Les anciennes clés privées sont archivées, chiffrées, pour que
l'historique reste lisible.

- **Personne ne peut migrer à la place de l'utilisateur** : seul un de ses appareils a les clés.
- **Les autres appareils** gardent l'accès s'ils se sont déverrouillés avec une version récente de l'app avant la
  migration : ils ont alors publié une clé ML-KEM préparée, certifiée par le compte. Les autres doivent être reliés de
  nouveau.
- **La clé de récupération change** ; l'ancienne ne fonctionne plus.
- **Les clés personnelles** (mémoire et conversations de l'IA, tableaux blancs) sont rescellées vers la nouvelle identité.

La migration s'ouvre à une date unique pour tout le serveur, avec une échéance 30 jours plus tard. Passé l'échéance, un
compte non migré ne reçoit plus de clé neuve de salon ni d'espace. Il peut migrer **sans limite de durée**. Il retrouve
alors l'accès dès que l'appareil d'un autre membre lui a rescellé les clés.

Côté utilisateur : [Passer au nouveau chiffrement](../01-prise-en-main/nouveau-chiffrement.md).

## Quand les clés de salon et d'espace sont-elles renouvelées ?

Le renouvellement demande le réglage `E2EE_KEY_ROTATION=on`. Sans lui, le serveur n'en demande aucun.

| Déclencheur | Effet sur l'écriture |
|---|---|
| Un membre part, est exclu, ou son compte est supprimé | Suspendue jusqu'à la nouvelle clé |
| Passage à la v5 : tous les détenteurs de la clé ont migré, ou l'échéance est passée | Aucun |

Le serveur ne crée jamais la clé : il demande la rotation, et l'appareil d'un membre la réalise. Il tire la clé neuve, la
scelle pour chaque membre et signe l'ensemble. La clé précédente est chiffrée sous la nouvelle (maillon `skc1`), ce qui
garde l'historique lisible. Au passage à la v5, les demandes sont étalées : 20 récentes au plus par organisation.

La clé d'une conversation privée est renouvelée quand les deux participants sont en v5. L'un des deux peut aussi demander
une nouvelle clé quand son appareil ne peut pas prouver l'origine de l'actuelle, ou ne peut plus l'ouvrir.

Un renouvellement protège **la suite**, pas le passé : une ancienne clé déjà copiée ouvre toujours ce qu'elle protégeait.

Code : [`keyRotationService.ts`](https://github.com/SilverCore-Git/synco_api/blob/main/src/services/keyRotation/keyRotationService.ts),
[`pqUpgradePlanner.ts`](https://github.com/SilverCore-Git/synco_api/blob/main/src/services/keyRotation/pqUpgradePlanner.ts),
[`keyRotation.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/keyRotation.ts).

## Comment les appels sont-ils protégés ?

Les appels privés et les sessions éphémères partagent l'échange `kx2` : une paire ML-KEM-1024 neuve à chaque fois, un
engagement préalable, puis une confirmation de clé. Il produit un code de 12 chiffres à comparer de vive voix. Le détail
est dans les fiches [06](./06-appels-prives-p2p.md) et [08](./08-sessions-ephemeres.md).

Cet échange ne dépend pas de l'identité du compte : il s'applique dès que les deux apps sont à jour, même si les comptes
n'ont pas migré. Les salons vocaux dérivent leur clé de celle du salon (fiche [07](./07-salons-vocaux-livekit.md)) : ils
sont protégés comme elle.

## Et le runtime Synco AI ?

Un runtime à jour a une clé ML-KEM-1024 pour recevoir les délégations et une clé ML-DSA-87 pour signer. Un compte v5
refuse de déléguer ses clés à un runtime qui n'a pas été mis à jour. Un compte v4 peut encore le faire, en ECDH. Voir
[Le runtime Synco AI](./runtime-synco-ai.md).

## Quels risques restent ?

- **Le passé n'est pas reprotégé.** Les messages et fichiers d'avant la migration gardent leur clé d'origine. Quiconque a
  copié leurs clés scellées en RSA pourrait les ouvrir avec un futur ordinateur quantique.
- **Messages privés avec un compte non migré.** Les clés restent scellées en RSA pour lui, même après l'échéance. La
  conversation entière en dépend : l'ouvrir chez l'un suffit à la lire.
- **Salons avec des membres non migrés.** Jusqu'à l'échéance, une copie de la clé reste scellée en RSA pour eux.
- **Code PIN de récupération.** Son échange (OPRF) repose sur la courbe P-256. Un attaquant qui réunirait la base de
  synco_api, un échange enregistré avec le service de récupération et un ordinateur quantique pourrait essayer les
  10 000 codes, puis ouvrir le compte. Ne pas activer cette option supprime ce risque.
- **Clé de session IA d'une organisation.** Elle est rescellée à la migration, pas renouvelée. Une ancienne copie RSA
  garde sa valeur.
- **Une migration forcée agit sur l'écran, pas sur l'API.** L'équipe de Synco peut retirer le bouton **Plus tard** à un
  compte, mais une app modifiée peut l'ignorer. L'échéance, elle, est appliquée par le serveur.
- **Appel face à une app ancienne.** L'appel se replie sur ECDH, la session éphémère sur RSA. Un intermédiaire peut
  provoquer ce repli. L'app l'affiche alors et désactive la vérification du code.
- **Appel sans second chiffrement.** Si un navigateur ne permet pas de chiffrer les trames, seul le chiffrement WebRTC
  protège l'appel. Sa résistance à un ordinateur quantique dépend du navigateur et n'est pas garantie. L'app le dit.
- **Webhooks.** Ils restent en ECDH P-256 (fiche [11](./11-webhooks-notifications-presence.md)), et leur contenu est lu
  par le serveur.
- **Signatures entre services.** Les tickets de fichiers, entre l'API et le CDN, restent en Ed25519. Ils ne protègent
  aucun contenu.
- **Un client modifié.** La v5 ne change rien à la limite du chiffrement livré par le web
  (fiche [12](./12-perimetre-limites-modele-de-menace.md)).

## Pourquoi du code RSA, ECDSA et ECDH existe-t-il encore ?

Pour **lire**. Les anciens messages privés portent chacun une clé scellée en RSA, les anciennes signatures sont en ECDSA,
et un compte jamais migré doit pouvoir s'ouvrir pour migrer. Cette lecture est gardée sans date de fin.

L'écriture ancienne ne subsiste que dans des cas définis :

- un scellé RSA vers un destinataire qui n'a pas migré ;
- les signatures et les appareils d'un compte v4 ;
- « Renouveler mes clés » sur un compte v4, tant que la migration n'est pas ouverte ;
- une clé de signature ECDSA pour un compte v2 ou v3 qui n'en avait pas : elle sert à signer son passage à la suite ;
- le repli d'un appel ou d'une session éphémère face à une app ancienne ;
- la délégation d'un compte v4 à un runtime non mis à jour.

## Voir aussi

- [Fondations cryptographiques](./01-fondations-cryptographiques.md)
- [E2EE v4 : multi-appareil](./13-e2ee-v4-multi-appareil.md)
- [Périmètre, limites et modèle de menace](./12-perimetre-limites-modele-de-menace.md)
- [Passer au nouveau chiffrement](../01-prise-en-main/nouveau-chiffrement.md)

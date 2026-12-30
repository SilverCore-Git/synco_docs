# 01 — Fondations cryptographiques : identité, code PIN, confiance

| | |
|---|---|
| **Date** | 2026-09-28 — complété le 2026-10-05 (identité de signature, enveloppes signées — audit FC4 §2), revu le 2026-12-30 |
| **Fichiers clés** | [`synco_app/src/assets/utils/crypto.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/crypto.ts), [`synco_app/src/App.vue`](https://github.com/SilverCore-Git/synco_app/blob/main/src/App.vue), [`synco_app/src/assets/utils/keyTrust.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/keyTrust.ts), [`synco_app/src/assets/utils/keyPinning.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/keyPinning.ts), [`synco_app/src/assets/utils/keyEnvelope.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/keyEnvelope.ts), [`src/services/pinSecurityService.ts`](https://github.com/SilverCore-Git/synco_api/blob/main/src/services/pinSecurityService.ts), [`src/routes/users.ts`](https://github.com/SilverCore-Git/synco_api/blob/main/src/routes/users.ts) |
| **Modèles Prisma** | `User` (dont `publicSignKey`/`encryptedSignPrivateKey`/`signKeyIv`), `UserPinSecret`, et les colonnes `creatorId`/`commitment`/`signature` de `ThreadKey`/`WorkspaceKey`/`DMConversationKey`/`AiSessionKey` |
| **Statut E2EE** | ✅ Fondation E2EE — la clé privée n'est **jamais** disponible en clair côté serveur. Depuis le 05/10, l'**origine** des clés symétriques distribuées est elle-même authentifiable (voir §6), pas seulement leur confidentialité. |

---

> **Trois architectures de compte coexistent.** Cette fiche décrit les fondations posées avant la v4 (PIN `legacy`, `v2`,
> `v3`) et les mécanismes de confiance qui valent pour tous les comptes (§4 à §6). Un compte **v4** protège ses clés par
> ses appareils et une clé de récupération, plus par le PIN : fiche [13](./13-e2ee-v4-multi-appareil.md). Un compte **v5**
> remplace en plus RSA par ML-KEM-1024 et ECDSA par ML-DSA : fiche [15](./15-e2ee-v5-post-quantique.md).

## 1. L'identité cryptographique de chiffrement (RSA-OAEP)

Avant la v5, l'E2EE d'un compte repose sur **une paire de clés RSA**, générée dans le navigateur au tout premier déverrouillage. C'est la paire qui **chiffre** — pour la paire qui **signe** (identité de l'émetteur d'une clé, pas confidentialité), voir §3.

```
crypto.subtle.generateKey({
    name: "RSA-OAEP",
    modulusLength: 4096,
    publicExponent: 65537,
    hash: "SHA-256"
}, true, ["encrypt", "decrypt"])
```

- **Clé publique** : exportée en JWK, sérialisée en JSON, envoyée au serveur, stockée dans `User.publicKey`. C'est elle que les autres membres utilisent pour sceller les clés symétriques à votre intention.
- **Clé privée** : exportée en PKCS#8, **chiffrée localement** en AES-256-GCM avec une clé maître dérivée du code PIN, puis envoyée au serveur sous forme chiffrée uniquement (`User.encryptedPrivateKey` + `User.keyIv`).

Détail important : après le chiffrement, la clé privée est **réimportée en version non extractible** (`extractable = false`) avant d'être placée dans l'état applicatif (`privateKey` ref). Même une injection JavaScript dans la page ne peut donc pas exporter la clé privée en clair — elle peut seulement l'utiliser pour déchiffrer tant que la session est déverrouillée.

La clé privée **ne vit qu'en mémoire vive**, dans un `ref` Vue au niveau module. Elle n'est jamais écrite dans `localStorage`, `sessionStorage` ni IndexedDB. Un rechargement de page oblige à déverrouiller de nouveau.

`lockSecurity()` remet simplement `privateKey.value = null` : verrouiller revient à oublier la clé.

## 2. Le code PIN — trois générations coexistantes

Cette section concerne les comptes antérieurs à la v4. À partir de la v4, le PIN est un verrou local : le serveur n'en
reçoit aucun vérificateur.

Le préfixe de `User.pinSalt` identifie le schéma utilisé par le compte. Les trois coexistent en production pour ne verrouiller aucun compte existant.

### 2.1 Schéma « legacy » (aucun préfixe)

- PIN à **4 chiffres**.
- `masterKey = PBKDF2-SHA256(pin, salt, 100 000 itérations) → AES-GCM 256`.
- Défense **entièrement côté client**. Un attaquant qui vole le triplet (`encryptedPrivateKey`, `keyIv`, `pinSalt`) peut tester les 10 000 PIN possibles hors ligne.

> Le code documente explicitement pourquoi le compteur d'itérations n'a pas été relevé globalement : cela aurait changé la clé maître dérivée de **tous** les comptes existants et les aurait définitivement verrouillés.

### 2.2 Schéma `v2:`

- PIN de **6 à 10 chiffres**.
- `masterKey = PBKDF2-SHA256(pin, salt, 600 000 itérations)` — recommandation OWASP 2023.
- Toujours entièrement côté client, mais l'espace de recherche et le coût de dérivation rendent la force brute hors ligne bien plus coûteuse.

### 2.3 Schéma `v3:`

Remplacé par la v4 (fiche 13) : un vol de la base et du `wrapSecret` permettait encore d'essayer les 10 000 PIN hors ligne.
Il revient à 4 chiffres pour l'ergonomie, en déplaçant la barrière anti-force-brute du client vers le serveur.

```
unlockKey  = PBKDF2-SHA256(pin, rawSalt, 210 000 itérations, 256 bits)
verifier   = HMAC-SHA256(unlockKey, "synco-pin-verifier-v3")        → envoyé au serveur
wrapSecret = 32 octets aléatoires                                    → stocké côté serveur
masterKey  = HKDF-SHA256(ikm = unlockKey, salt = wrapSecret,
                         info = "synco-pin-masterkey-v3")            → AES-GCM 256
```

Propriétés :

1. **Le serveur n'apprend jamais le PIN.** Il ne reçoit que `verifier`, un HMAC à sens unique. Il ne peut pas remonter à `unlockKey`, encore moins au PIN.
2. **Le client seul ne peut pas déchiffrer.** `masterKey` exige `wrapSecret`, qui n'existe que côté serveur, libéré uniquement par `POST /me/pin/unlock` après présentation d'un `verifier` correct.
3. **Un vol du blob client est cryptographiquement insuffisant.** L'attaquant doit passer par un endpoint réseau soumis à verrou, une fois par PIN candidat.

Le compteur PBKDF2 est volontairement plus bas qu'en v2 (210 000 vs 600 000) : le plancher OWASP suppose que le KDF est la **seule** défense, hypothèse qui ne tient plus en v3 ; on garde donc juste « pas instantané » sans pénaliser les appareils mobiles à chaque déverrouillage.

### 2.4 Le verrou serveur anti-force-brute

[`src/services/pinSecurityService.ts`](https://github.com/SilverCore-Git/synco_api/blob/main/src/services/pinSecurityService.ts)

| Tentatives échouées | Conséquence |
|---|---|
| 1 → 5 | Aucune (tolérance aux fautes de frappe) |
| 3 | 📧 Email d'alerte de sécurité envoyé (avant même le premier verrou) |
| 6 | Verrou 30 s |
| 7 | Verrou 2 min |
| 8 | Verrou 10 min |
| 9 | Verrou 1 h |
| 10 et + | Verrou 24 h (plafond, ne réescalade plus) |

Le compteur (`failedAttempts`, `lockedUntil`, `lastFailedAt`, `alertedAt`) vit dans `UserPinSecret`. `alertedAt` évite de spammer l'utilisateur à chaque échec.

Dans le pire cas atteignable, tester les 10 000 PIN à 24 h par tentative dépasse largement toute fenêtre d'attaque réaliste.

> Historique : l'audit `N6-pin-bruteforce-protection-inerte` du 14/09/2026 avait relevé que cette protection était présente mais inopérante. Elle a été corrigée depuis.

### 2.5 Réinitialisation du PIN — perte de données irréversible

Pour un compte `legacy`, `v2` ou `v3`, réinitialiser le PIN crée une **nouvelle paire de clés**. La nouvelle clé privée
n'ouvre pas les `ThreadKey`, `WorkspaceKey`, `DMConversationKey` ou `AiSessionKey` scellées pour l'ancienne : l'historique
est perdu, sauf ce qu'un autre membre peut resceller vers la nouvelle clé.

**À partir de la v4, un PIN oublié ne fait plus perdre l'historique** tant qu'il reste un autre moyen d'ouvrir le compte :

- un autre appareil déjà relié ;
- la **clé de récupération**, montrée une seule fois à l'utilisateur ;
- le **code PIN de récupération**, facultatif.

Sans aucun des trois, il faut repartir de zéro. Synco ne détient **aucun séquestre** et ne peut pas restaurer un compte.
Une organisation n'a pas non plus de clé de récupération pour ses membres. Voir fiche
[12](./12-perimetre-limites-modele-de-menace.md).

## 3. L'identité cryptographique de signature (ECDSA P-256) — audit FC4 §2

Un compte v5 signe avec ML-DSA-87 à la place d'ECDSA P-256. Le rôle de cette identité est le même.

[`synco_app/src/assets/utils/crypto.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/crypto.ts), [`synco_app/src/assets/utils/keyEnvelope.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/keyEnvelope.ts)

### 3.1 Pourquoi une seconde paire de clés

La paire RSA du §1 répond à une seule question : *« avec quelle clé publique sceller un secret pour cet utilisateur ? »* Elle ne répond pas à : *« qui a réellement créé/choisi ce secret ? »*

Pour les clés symétriques distribuées (`ThreadKey`, `WorkspaceKey`, `DMConversationKey`, `AiSessionKey`), c'est précisément cette seconde question qui comptait encore sans réponse jusqu'au 05/10 : le §4 (TOFU) protège l'identité RSA elle-même, et le §5 (épinglage par engagement) protège une clé symétrique *après* sa première apparition — mais rien ne garantissait qu'une clé acceptée au tout premier contact avait bien été produite par un membre légitime plutôt que plantée par un serveur compromis. C'est ce que corrige l'enveloppe signée du §6, et elle a besoin d'une identité **de signature**, distincte de l'identité **de chiffrement** : on ne réutilise jamais une clé RSA-OAEP pour signer.

### 3.2 Génération et stockage

```
crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"])
```

- **Clé publique** : JWK, stockée dans `User.publicSignKey` — exposée avec le même statut que `User.publicKey` (projection `PUBLIC_USER_SELECT`, annuaire des membres d'org).
- **Clé privée** : exportée en PKCS#8, chiffrée en AES-256-GCM sous **le même `masterKey`** que la clé privée RSA (même PIN, pas de secret supplémentaire à retenir), stockée dans `User.encryptedSignPrivateKey` + `User.signKeyIv` — pour la même raison que `encryptedPrivateKey` : un second appareil doit pouvoir la déchiffrer avec le même PIN.
- Comme la clé privée RSA, elle est réimportée **non extractible** (`sign` uniquement) avant d'être placée dans `privateSignKey` (ref module, jamais persistée, vidée par `lockSecurity()`).

Elle est générée **au même moment** que la paire RSA, à la création du compte ou à une réinitialisation de PIN (`setupFirstTimeSecurityV3` appelle `generateSigningKeypair(masterKey)` et renvoie les deux paires d'un coup).

### 3.3 Migration des comptes existants

Tout compte créé avant le 05/10 n'a pas de `publicSignKey`. `App.vue` corrige cela au vol, après n'importe quel déverrouillage réussi, tant que `user.value.publicSignKey` est vide :

```
migrateSigningKeyIfNeeded(pin, pinSalt)
   │
   ├─ legacy / v2 → deriveMasterKey(pin, salt) directement
   │
   └─ v3 → nouveau round-trip verifier → wrapSecret (POST /me/pin/unlock, même verrou anti-force-brute que le déverrouillage)
            └─→ deriveMasterKeyV3(...) → generateSigningKeypair(masterKey)
                   │
                   └─→ PATCH /me/signKey { publicSignKey, encryptedSignPrivateKey, signKeyIv }
```

Best-effort : un échec (réseau, PIN verrouillé) n'empêche pas d'utiliser l'application, et sera retenté au prochain déverrouillage puisque `publicSignKey` reste vide côté serveur jusqu'au succès. Pendant cette fenêtre, les enveloppes du §6 sont simplement absentes pour les clés que ce compte distribue — traitées comme avant le 05/10, pas comme une erreur.

Contrairement à la migration PIN `legacy → v3` (§2.5, qui refuse un compte déjà `v2:`/`v3:`), `PATCH /me/signKey` n'impose **aucune immutabilité côté serveur** : la confiance sur cette clé est portée côté client (§4), pas par une règle serveur, qui n'est de toute façon pas en position de juger de sa légitimité.

## 4. Trust-On-First-Use : ne pas croire le serveur sur parole

[`synco_app/src/assets/utils/keyTrust.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/keyTrust.ts)

Le maillon faible théorique de tout E2EE avec annuaire de clés centralisé : le serveur distribue les clés publiques, donc un serveur malveillant peut substituer la sienne et monter une attaque de l'intercepteur.

Synco répond par un **TOFU local**, dédoublé depuis le 05/10 en **deux magasins cloisonnés**, complétés par un **lien** entre les deux clés d'un même contact (`identity-binding:`) :

| | Clé de **chiffrement** (RSA ou ML-KEM) | Clé de **signature** (EC ou ML-DSA) |
|---|---|---|
| Fonction | `requireTrustedKey()` / `resolveRecipientKey()` | `requireTrustedSignKey()` |
| Préfixe IndexedDB | `trusted-pubkey:` | `trusted-signkey:` |
| Canonicalisation | `canonicalEncryptionJwk()` (RFC 7638) | `canonicalSignJwk()` |
| Sur rencontre inédite | épingle (TOFU) | épingle (TOFU) |
| Sur clé différente | `UntrustedKeyError('changed')` + alerte (`keyTrustAlerts`, `KeyTrustAlerts.vue`) — rattrapable après comparaison du code de sécurité | `UntrustedKeyError('changed')` — même alerte, même rattrapage : les deux clés sont validées ensemble |
| Changement signé par l'ancienne identité | accepté sans alerte (voir ci-dessous) | accepté sans alerte |
| Sert à | sceller une clé symétrique *pour* cet utilisateur | vérifier qu'une enveloppe (§6) a bien été signée *par* cet utilisateur |

Propriétés communes aux deux :

- `identityCode()` produit le **code de sécurité** : le SHA-256 des deux clés publiques des deux personnes, affiché en seize groupes de 4 caractères. Il est identique des deux côtés et se compare **de vive voix**. Avant de l'afficher, l'app vérifie que les clés publiques servies pour soi-même correspondent bien à ses clés privées ;
- `trustVerifiedIdentity()` épingle ensemble les deux clés d'un contact, après cette comparaison ;
- `lookupCreatorSignKey(creatorId)` résout la clé de signature publique d'un créateur depuis l'annuaire des membres déjà chargé (`openedOrg.value.members`) — aucune requête réseau dédiée ; renvoie `null` si l'annuaire n'a pas encore été chargé localement, traité comme « non vérifiable » plutôt que comme une alerte (voir §6.3).

Une clé changée sans preuve bloque l'envoi d'un message privé et tout partage de clé vers ce contact. La conversation concernée affiche une ligne (`KeyChangeNotice.vue`) ; l'utilisateur compare le code puis valide. Aucune fenêtre ne s'ouvre d'elle-même tant qu'il n'écrit pas à ce contact.

> Cette mesure vient de la remédiation d'un constat d'audit (« le serveur ne doit pas être une source d'identité de clé faisant autorité »).

**Changement de clés prouvé.** Quand un compte renouvelle ses clés ou passe en v5, son ancienne clé de signature
signe la nouvelle identité. L'appareil suit cette **chaîne de transitions** depuis la clé de signature qu'il a épinglée. Le
serveur transmet la chaîne mais ne peut pas la forger **à partir de cette clé**. Cela suppose deux choses :

- l'appareil connaissait déjà la clé de signature du contact : sans elle, rien ne se vérifie et l'alerte s'affiche ;
- il a noté les **deux** clés du contact ensemble, au premier contact ou après comparaison du code. Sinon, rien ne prouve
  que la clé qui a signé la chaîne appartient au même contact, et une vérification est demandée.

Une clé seulement notée à l'ouverture de l'organisation compte aussi : si une autre la remplace sans chaîne valide, c'est un
changement, pas un premier contact. Si la chaîne est valide, la nouvelle clé est acceptée sans alerte.

La nouvelle identité signe en retour la liste de ses **anciennes clés de signature**. Un appareil neuf, qui ne connaît que
la clé actuelle, peut ainsi reconnaître une clé de salon signée avant le renouvellement. Une « ancienne clé » absente de
cette liste signée ne permet que de lire. Quelqu'un qui aurait volé l'ancienne clé
privée pourrait donc produire un changement accepté en silence.

**Limite connue, commune aux deux magasins :** le cache est par appareil. Sur un nouvel appareil, toutes les clés sont « nouvelles » — première connexion = confiance implicite. C'est exactement la limite que l'enveloppe signée du §6 réduit (sans l'éliminer) pour les clés *symétriques* : elle ne change rien au TOFU sur les identités elles-mêmes.

## 5. Clés symétriques : épinglage par engagement — audit FC4 §1

[`synco_app/src/assets/utils/keyPinning.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/keyPinning.ts)

Avant le §6, une clé symétrique (`ThreadKey`, `WorkspaceKey`, `DMConversationKey`, `AiSessionKey`) servie par l'API était simplement acceptée et utilisée — y compris pour redéchiffrer silencieusement tout l'historique si le serveur en substituait une autre à la suite d'un redémarrage de clé. `keyPinning.ts` applique le même principe que le TOFU du §4, mais à la **valeur de la clé elle-même**, par `(contexte, version)` plutôt que par identité d'utilisateur :

```
keyCommitment(clé, ctx, version) = SHA-256("synco-key-commit-v1|" ‖ ctx ‖ "|" ‖ version ‖ "|" ‖ octets bruts de la clé)
```

- `pinOrCheckKey()` : première clé vue pour `(ctx, version)` → engagement mémorisé (IndexedDB, cloisonné par compte) ; clé différente ensuite pour le **même** `(ctx, version)` → `KeyChangedError`, la clé n'est ni lue ni utilisée pour écrire, jusqu'à une décision explicite (`repinKey()`, après vérification par l'utilisateur — voir `ThreadView.vue`).
- `ctx` prend la forme `space:<id>` / `thread:<id>` / `dm:<id>` / `ai:<id>`.

**Limite assumée et documentée dans le code lui-même** (`keyPinning.ts`, en-tête du fichier) : *une fausse clé servie dès le tout premier accès à un `(ctx, version)` est épinglée telle quelle* — le mécanisme détecte un changement **après** le premier contact, pas une substitution **au** premier contact. C'est exactement le trou que ferme l'enveloppe signée ci-dessous.

## 6. Enveloppes signées de distribution de clé — audit FC4 §2

[`synco_app/src/assets/utils/keyEnvelope.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/keyEnvelope.ts)

### 6.1 Le principe

Quand un membre crée ou redistribue une copie d'une clé symétrique, il **signe** `(contexte, version, engagement)` avec sa propre clé de signature (§3), en plus de sceller la clé pour chaque destinataire (RSA-OAEP ou `pq1`). Le destinataire vérifie cette signature contre la clé de signature **épinglée** (§4) du créateur *avant* de faire confiance à la clé — y compris lors de la **toute première** rencontre avec ce `(contexte, version)`, ce que le `pinOrCheckKey()` du §5 ne peut pas faire seul.

```
KeyEnvelope = { v: 1, ctx, version, creatorId, commitment, signature }

signature = ECDSA-P256-SHA256 ou ML-DSA-87 (compte v5) (
    privateSignKey_du_créateur,
    "synco-key-envelope-v1|" ‖ ctx ‖ "|" ‖ version ‖ "|" ‖ commitment
)
commitment = keyCommitment(clé_brute, ctx, version)      // même fonction que le §5
```

Une seule signature couvre **tout un lot** de scellés différents (un par destinataire) : le `commitment` ne dépend que de la valeur de la clé, du contexte et de la version — jamais du scellé d'un destinataire en particulier, qui diffère pourtant pour chacun.

### 6.2 Vérification côté réception

`acceptServedCurrentKey()` ([`keyVersions.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/keyVersions.ts)) est le passage unique d'une clé courante de salon, d'espace ou de message privé :

```
1. version < plus haute version déjà acceptée ici → KeyEnvelopeError('rolled-back') : pas de retour en arrière.
2. Enveloppe vérifiée :
     a. recalcule keyCommitment() sur la clé RÉELLEMENT déchiffrée (pas sur une valeur déclarée)
        et la compare à `commitment` ;
     b. vérifie la signature avec les clés de signature connues du créateur (épinglée, ou reconnue par elle, §4).
   → « prouvée », « non prouvée » ou refusée, selon la version (§6.3).
3. pinOrCheckKey() (§5) : une clé différente de celle épinglée est refusée dans tous les cas.
4. Clé prouvée : épinglée, version notée, lecture et écriture.
   Clé non prouvée : lecture seule, rien n'est épinglé.
```

Les clés de l'IA (`AiSessionKeyService.ts`, `aiRuntime/defaults.ts`) gardent une règle plus ancienne, `verifyKeyEnvelopeIfPresent()` : une enveloppe absente, ou d'un créateur introuvable, y est acceptée ; une enveloppe fausse est refusée.

### 6.3 Que vaut une clé dont l'origine n'est pas prouvée ?

| Cas | Version 1 | Version 2 et suivantes |
|---|---|---|
| Enveloppe valide, d'une clé de confiance | Lecture et écriture | Lecture et écriture |
| Enveloppe signée par une ancienne clé non reconnue | Lecture seule | Lecture seule |
| Enveloppe absente, fausse, ou créateur inconnu | Lecture seule | **Refusée** |
| Clé différente de celle épinglée | **Refusée** | **Refusée** |
| Version plus ancienne que la dernière acceptée | **Refusée** | **Refusée** |

Une enveloppe fausse en version 1 vaut une enveloppe absente : le serveur pourrait de toute façon la retirer.

**Les anciennes conversations ne se bloquent pas.** Un appareil qui utilisait déjà exactement cette clé en version 1
continue d'écrire. Il **signe** alors l'enveloppe manquante, et le serveur la pose sur les copies des autres
([`keyAttestation.ts`](https://github.com/SilverCore-Git/synco_app/blob/main/src/assets/utils/keyAttestation.ts)) : un
appareil neuf passe ainsi en écriture. Si plus aucun appareil ne peut la confirmer, une nouvelle clé peut être créée, dans
un salon par une personne qui le gère, dans une conversation privée par l'un des deux participants. Il n'y a pas
d'équivalent pour une clé d'espace.

### 6.4 Ce que §6 corrige, et ce qu'il ne corrige pas

**Corrige :** un serveur (ou toute partie en capacité d'écrire dans `ThreadKey`/`WorkspaceKey`/`DMConversationKey`/`AiSessionKey`) ne peut pas faire **écrire** un appareil avec une clé arbitraire de salon, d'espace ou de message privé sans la signature privée d'un membre dont l'appareil connaît l'identité. Il peut encore faire **lire** sous une clé de version 1 non prouvée : l'interface indique alors la lecture seule.

**Ne corrige pas (limites assumées, à relire avec la fiche [12](./12-perimetre-limites-modele-de-menace.md)) :**

- **Authenticité ≠ autorisation.** La signature prouve que `creatorId` a bien produit cette clé, pas qu'il avait le droit de la distribuer dans ce contexte précis — cette autorisation reste vérifiée côté serveur (rangs de rôle, appartenance à l'espace/salon), jamais recalculée côté client à partir de l'enveloppe.
- **La toute première rencontre avec une identité de signature reste du TOFU** (§4) : l'enveloppe déplace la confiance « quelle clé croire » vers « quelle identité croire », elle ne l'élimine pas.
- **Un appareil neuf ne détecte pas un retour à une version antérieure** : il n'a encore noté aucune version. Un appareil qui a déjà accepté une version refuse les plus anciennes.
- **Un membre ajouté par le serveur** reçoit la clé s'il figure dans la liste des membres affichée. L'app annonce ce nouvel accès dans le salon (« a reçu l'accès aux messages de ce salon ») : l'ajout devient visible, il n'est pas empêché.
- **Le contrôle de `synco_api` n'est pas une garantie.** L'API vérifie la signature d'une enveloppe posée après coup, pour écarter les erreurs ; seule la vérification faite par l'app compte, car le serveur n'est pas l'ancre de confiance.
- **Une ancienne clé non prouvée peut resservir pour un fichier.** Modifier un fichier resté sous une version 1 non prouvée, après la création d'une nouvelle clé, le rescelle sous l'ancienne.
- **Les salons créés avant décembre 2026 ont une première `ThreadKey` non signée.** Depuis, l'app choisit elle-même l'identifiant du salon et signe sa clé dès la création.
- **Les invités par lien d'invitation ne portent aucune enveloppe.** Le flux `ThreadInvites.ts` reste inchangé par cet audit.

## 7. Chaîne de confiance complète

Cette section décrit un compte **v4**. Les différences des comptes v3 et v5 sont à la fin. Dans les schémas, le vert
montre une clé ou ce qu'elle permet de lire.

### Comment s'ouvrent mes clés ?

![Un appareil déjà connecté, la clé de récupération ou le code PIN de récupération ouvrent la clé de compte. Elle ouvre la clé de chiffrement et la clé de signature. Les serveurs de Synco gardent ces trois clés enfermées.](./captures/schema-ouvrir-mes-cles-light.webp)
![Un appareil déjà connecté, la clé de récupération ou le code PIN de récupération ouvrent la clé de compte. Elle ouvre la clé de chiffrement et la clé de signature. Les serveurs de Synco gardent ces trois clés enfermées.](./captures/schema-ouvrir-mes-cles-dark.webp)

1. **Un seul accès suffit** : un appareil déjà connecté, avec son verrou ; la clé de récupération de 56 caractères ; ou le
   code PIN de récupération, si vous l'avez activé.
2. Cet accès ouvre la **clé de compte** (AK), une clé AES-256 tirée au hasard.
3. La clé de compte ouvre vos deux **clés d'identité** : la clé de chiffrement (RSA-OAEP 4096, §1) et la clé de signature
   (ECDSA P-256, §3).

Les serveurs de Synco gardent ces trois clés **enfermées** : une copie de la clé de compte par accès, et les deux clés
d'identité chiffrées par la clé de compte. Le code PIN de récupération est l'accès le plus faible : il dépend de deux
services séparés, et qui prendrait le contrôle des deux pourrait essayer les 10 000 codes (fiche
[13](./13-e2ee-v4-multi-appareil.md), §14).

### Que permettent mes clés ?

![La clé de chiffrement ouvre les clés de salon, d'espace, de messages privés et de discussion IA, gardées enfermées par les serveurs de Synco. Elles rendent les contenus lisibles sur votre appareil. La clé de signature prouve ce qui vient de vous.](./captures/schema-ce-que-mes-cles-ouvrent-light.webp)
![La clé de chiffrement ouvre les clés de salon, d'espace, de messages privés et de discussion IA, gardées enfermées par les serveurs de Synco. Elles rendent les contenus lisibles sur votre appareil. La clé de signature prouve ce qui vient de vous.](./captures/schema-ce-que-mes-cles-ouvrent-dark.webp)

**La clé de chiffrement ouvre les clés qui vous sont destinées.** Les serveurs de Synco les gardent scellées pour vous.
Votre appareil les ouvre, puis lit les contenus :

| Clé | Ce qu'elle ouvre |
|---|---|
| Clé de salon (`ThreadKey`), une par salon | Messages, fichiers et index de recherche du salon. La clé du son et de la vidéo du salon vocal en est dérivée |
| Clé d'espace (`WorkspaceKey`), une par espace | Fichiers de l'espace |
| Clés de messages privés | Une clé différente pour chaque message, et une clé de conversation (`DMConversationKey`) pour les fichiers. Voir fiche [04](./04-messages-prives-dm.md) |
| Clé de discussion IA, propre à chaque discussion | Vos échanges avec l'IA, dans les modes chiffrés de bout en bout seulement. Selon le mode, elle est gardée ou remplacée à chaque enregistrement. La clé d'organisation (`AiSessionKey`) ne sert plus qu'aux titres et aux anciennes discussions. Voir fiche [10](./10-assistant-ia-et-recherche.md) |

**La clé de signature prouve ce qui vient de vous :**

- vos **messages** ;
- vos **appareils** : elle certifie chacun d'eux ;
- les **clés que vous créez** pour les autres. Leur appareil vérifie l'enveloppe signée (§6) avec votre clé de signature,
  qu'il a notée (§4). Il note aussi la clé reçue et refuse qu'une autre la remplace sous la même version (§5).

### Qu'est-ce qui change pour un compte v3 ou v5 ?

- **Compte v3 :** ni clé de compte, ni appareils, ni clé de récupération. Le PIN de 4 chiffres, combiné à un secret que le
  serveur libère si le PIN est bon, donne la clé qui ouvre les deux clés d'identité (§2.3). La suite est identique.
- **Compte v5 :** même organisation, avec des clés post-quantiques (ML-KEM-1024 et ML-DSA-87). Chaque appareil signe les
  messages avec sa propre clé, certifiée par le compte. Les messages privés utilisent la clé de conversation, sans clé par
  message. La v5 n'est active que si le serveur l'a ouverte (fiche [15](./15-e2ee-v5-post-quantique.md)).

## 8. Ce que cette fondation ne protège pas

- **Un appareil compromis pendant une session déverrouillée.** Les deux clés privées (chiffrement et signature) sont en mémoire et utilisables ; le verrouillage ne protège qu'au repos.
- **Le premier contact avec une identité** (de chiffrement §4, ou de signature §3/§4), sur un appareil neuf — pas de cache TOFU encore constitué. L'enveloppe signée (§6) authentifie l'**origine** d'une clé symétrique une fois les identités en présence déjà de confiance ; elle ne fait pas de Synco un système « zero trust » dès la première rencontre.
- **L'autorisation d'un créateur légitime mais malveillant.** Un membre qui a réellement le droit de distribuer une clé pour un contexte (admin d'espace, participant d'un DM, détenteur `ORG_AI`...) peut la signer valablement tout en y plaçant un secret compromis par ailleurs — l'enveloppe prouve l'auteur, pas ses intentions.
- **Les métadonnées.** Le serveur connaît qui parle à qui, quand, dans quel salon, avec combien de pièces jointes de quelle taille — et, depuis le 05/10, qui a créé/distribué chaque copie de clé (`creatorId` en base, non chiffré).
- **Le code du client lui-même.** Synco est une application web : le serveur sert le JavaScript qui manipule les clés. Un serveur malveillant peut servir un client modifié. C'est la limite structurelle de tout E2EE livré par le web, mitigée seulement par les binaires Tauri/Capacitor (desktop/mobile), où le code est empaqueté et signé.

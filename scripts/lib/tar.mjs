// Archive tar (format ustar POSIX) compressée en gzip, sans dépendance.
// Écriture déterministe : entrées triées, mode 0644, uid/gid 0, même date pour tous les fichiers. Une même
// révision de docs/ donne donc toujours la même archive et le même sha256.
// Lecture : utilisée par les tests (et réutilisable par synco_app/scripts/fetch-docs.mjs).
import { gunzipSync, gzipSync } from 'node:zlib';

const BLOCK = 512;

function field(buf, offset, length, value) {
  const bytes = Buffer.from(value, 'utf8');
  if (bytes.length > length) throw new Error(`tar : « ${value} » trop long pour un champ de ${length} octets`);
  bytes.copy(buf, offset);
}

const octal = (n, length) => n.toString(8).padStart(length - 1, '0') + '\0';

function splitName(name) {
  if (Buffer.byteLength(name) <= 100) return { prefix: '', name };
  const cut = name.lastIndexOf('/', name.length - 1);
  const prefix = name.slice(0, cut);
  const rest = name.slice(cut + 1);
  if (cut <= 0 || Buffer.byteLength(prefix) > 155 || Buffer.byteLength(rest) > 100) {
    throw new Error(`tar : chemin trop long pour ustar : ${name}`);
  }
  return { prefix, name: rest };
}

function header(path, size, mtime) {
  const buf = Buffer.alloc(BLOCK);
  const { prefix, name } = splitName(path);
  field(buf, 0, 100, name);
  field(buf, 100, 8, octal(0o644, 8));
  field(buf, 108, 8, octal(0, 8));
  field(buf, 116, 8, octal(0, 8));
  field(buf, 124, 12, octal(size, 12));
  field(buf, 136, 12, octal(mtime, 12));
  buf.fill(0x20, 148, 156); // somme de contrôle calculée avec ce champ rempli d'espaces
  field(buf, 156, 1, '0');
  field(buf, 257, 6, 'ustar\0');
  field(buf, 263, 2, '00');
  field(buf, 345, 155, prefix);
  let sum = 0;
  for (const b of buf) sum += b;
  field(buf, 148, 8, sum.toString(8).padStart(6, '0') + '\0 ');
  return buf;
}

/**
 * @param {{ path: string, data: Buffer | string }[]} entries
 * @param {number} mtime secondes depuis l'epoch
 * @returns {Buffer} archive .tar.gz
 */
export function createTarGz(entries, mtime) {
  const parts = [];
  const sorted = [...entries].sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
  for (const { path, data } of sorted) {
    const body = Buffer.isBuffer(data) ? data : Buffer.from(data, 'utf8');
    parts.push(header(path, body.length, mtime), body);
    const pad = (BLOCK - (body.length % BLOCK)) % BLOCK;
    if (pad) parts.push(Buffer.alloc(pad));
  }
  parts.push(Buffer.alloc(BLOCK * 2));
  return gzipSync(Buffer.concat(parts), { level: 9 });
}

const str = (buf, offset, length) => {
  const s = buf.subarray(offset, offset + length);
  const end = s.indexOf(0);
  return s.subarray(0, end === -1 ? length : end).toString('utf8');
};

/**
 * Lit une archive .tar.gz (fichiers ordinaires seulement). Refuse les chemins absolus ou remontant avec `..`.
 * @returns {{ path: string, data: Buffer }[]}
 */
export function readTarGz(gz) {
  const tar = gunzipSync(gz);
  const out = [];
  let offset = 0;
  while (offset + BLOCK <= tar.length) {
    const h = tar.subarray(offset, offset + BLOCK);
    if (h.every((b) => b === 0)) break;
    const name = str(h, 0, 100);
    const prefix = str(h, 345, 155);
    const size = parseInt(str(h, 124, 12).trim() || '0', 8);
    const type = String.fromCharCode(h[156] || 0x30);
    const path = prefix ? `${prefix}/${name}` : name;
    offset += BLOCK;
    if (type === '0' || type === '\0') {
      if (path.startsWith('/') || path.split('/').includes('..')) throw new Error(`tar : chemin refusé : ${path}`);
      out.push({ path, data: Buffer.from(tar.subarray(offset, offset + size)) });
    }
    offset += Math.ceil(size / BLOCK) * BLOCK;
  }
  return out;
}

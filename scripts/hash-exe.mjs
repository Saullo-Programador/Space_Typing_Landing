import { createHash } from 'node:crypto';
import { readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const exePath = join(root, 'public', 'downloads', 'SpaceTyping.exe');

const bytes = statSync(exePath).size;
const hash = createHash('sha256').update(readFileSync(exePath)).digest('hex');
const sizeLabel = `${(bytes / 1_000_000).toFixed(1).replace('.', ',')} MB`;
const checksumLine = `${hash}  SpaceTyping.exe\n`;

writeFileSync(join(root, 'scripts', 'expected-exe.sha256'), checksumLine);
writeFileSync(join(root, 'public', 'downloads', 'SpaceTyping.exe.sha256'), checksumLine);
writeFileSync(
  join(root, 'src', 'app', 'data', 'exe-info.ts'),
  `// Arquivo gerado por scripts/hash-exe.mjs. Não edite manualmente.\n` +
    `export const EXE_SHA256 = '${hash}';\n` +
    `export const EXE_SIZE_BYTES = ${bytes};\n` +
    `export const EXE_SIZE_LABEL = '${sizeLabel}';\n`,
);

console.log(`SHA-256: ${hash}`);
console.log(`Tamanho: ${sizeLabel} (${bytes} bytes)`);
console.log('Atualizados: scripts/expected-exe.sha256, public/downloads/SpaceTyping.exe.sha256, src/app/data/exe-info.ts');

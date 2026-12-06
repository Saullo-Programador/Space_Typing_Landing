import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const exePath = join(root, 'public', 'downloads', 'SpaceTyping.exe');
const expectedPath = join(root, 'scripts', 'expected-exe.sha256');
const publicHashPath = join(root, 'public', 'downloads', 'SpaceTyping.exe.sha256');
const exeInfoPath = join(root, 'src', 'app', 'data', 'exe-info.ts');

const HEX = /^[a-f0-9]{64}$/;

function firstHash(file, label) {
  const value = readFileSync(file, 'utf8').trim().split(/\s+/)[0]?.toLowerCase() ?? '';
  if (!HEX.test(value)) {
    console.error(`[segurança] Hash inválido em ${label}.`);
    process.exit(1);
  }
  return value;
}

const actual = createHash('sha256').update(readFileSync(exePath)).digest('hex');
const expected = firstHash(expectedPath, 'scripts/expected-exe.sha256');
const publicHash = firstHash(publicHashPath, 'public/downloads/SpaceTyping.exe.sha256');
const exeInfoMatch = readFileSync(exeInfoPath, 'utf8').match(/EXE_SHA256\s*=\s*'([a-f0-9]{64})'/i);
const exeInfoHash = exeInfoMatch?.[1]?.toLowerCase() ?? '';

const checks = [
  ['scripts/expected-exe.sha256', expected],
  ['public/downloads/SpaceTyping.exe.sha256', publicHash],
  ['src/app/data/exe-info.ts', exeInfoHash],
];

const divergences = checks.filter(([, value]) => value !== actual);

if (divergences.length > 0) {
  console.error('\n[SEGURANÇA] O hash do executável não confere!\n');
  console.error(`  hash real: ${actual}\n`);
  for (const [label, value] of divergences) {
    console.error(`  ${label}: ${value || '(não encontrado)'}`);
  }
  console.error('\nSe a troca do .exe foi intencional, rode: npm run exe:hash');
  console.error('Revise o arquivo antes de publicar.\n');
  process.exit(1);
}

console.log(`[segurança] SHA-256 do executável confere: ${actual}`);

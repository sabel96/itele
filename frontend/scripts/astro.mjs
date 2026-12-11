import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const [target, command, ...args] = process.argv.slice(2);
if (!['github', 'production'].includes(target) || !['dev', 'build', 'preview'].includes(command)) {
  throw new Error('Uso: node scripts/astro.mjs github|production dev|build|preview');
}
const result = spawnSync(process.execPath, [fileURLToPath(new URL('../node_modules/astro/bin/astro.mjs', import.meta.url)), command, ...args], {
  stdio: 'inherit', env: { ...process.env, ITE_DEPLOY_TARGET: target },
});
if (result.error) throw result.error;
process.exit(result.status ?? 1);

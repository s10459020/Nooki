import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const network = 'nooki-local-loopback';
export const actions = ['preflight', 'init', 'start', 'test', 'stop'];
const exe = name => process.platform === 'win32' ? name + '.exe' : name;
function run(name, args, capture = true) {
  const r = spawnSync(exe(name), args, { cwd: root, encoding: 'utf8', stdio: capture ? ['ignore', 'pipe', 'pipe'] : 'inherit', windowsHide: true });
  if (r.error || r.status !== 0) throw new Error(`${name} ${args.join(' ')}: ${r.error?.code || `exit ${r.status}`}`);
  return (r.stdout || '').trim();
}
export function parseAction(args) {
  if (args.length !== 1 || !actions.includes(args[0])) throw new Error('Use one of: ' + actions.join(', '));
  return args[0];
}
export function safeNetwork(info) {
  return Array.isArray(info) && info.length === 1 && info[0].Driver === 'bridge' && info[0].Options?.['com.docker.network.bridge.host_binding_ipv4'] === '127.0.0.1';
}
function guard() {
  if (existsSync(resolve(root, 'supabase/.temp/project-ref'))) throw new Error('Linked Supabase project detected; use an isolated, unlinked local checkout.');
}
function configured() {
  return ['config.toml','config.jsonc'].some(f => existsSync(resolve(root, 'supabase', f)));
}
function preflight() {
  const checks = { node: process.version, git: null, docker: null, supabase: null };
  const failures = [];
  if (Number(process.versions.node.split('.')[0]) < 22) failures.push('Node 22+ required');
  for (const [name,args] of [['git',['--version']],['docker',['info','--format','{{.ServerVersion}}']],['supabase',['--version']]]) {
    try { checks[name] = run(name,args); } catch(e) { failures.push(e.message); }
  }
  console.log(JSON.stringify({checks, failures, ready: failures.length === 0}, null, 2));
  if (failures.length) throw new Error('Preflight blocked; no services started.');
}
function ensureNetwork() {
  const names = run('docker',['network','ls','--format','{{.Name}}']).split(/\r?\n/);
  if (!names.includes(network)) run('docker',['network','create','--driver','bridge','--opt','com.docker.network.bridge.host_binding_ipv4=127.0.0.1',network]);
  if (!safeNetwork(JSON.parse(run('docker',['network','inspect',network])))) throw new Error('Refusing network without loopback-only host binding.');
}
export function main(args) {
  const action = parseAction(args); guard();
  if (action === 'preflight') return preflight();
  if (action === 'init') {
    if (!configured()) run('supabase',['init']);
    if (!configured()) throw new Error('No generated local config found.');
    console.log('Local config exists; review and commit it after environment validation.'); return;
  }
  if (!configured()) throw new Error('Run init first.');
  if (action === 'start') { preflight(); ensureNetwork(); run('supabase',['start','--network-id',network]); console.log('Local stack started; credentials intentionally omitted.'); }
  if (action === 'test') run('supabase',['test','db','--local'],false);
  if (action === 'stop') { run('supabase',['stop']); console.log('Local stack stopped; no volume deletion requested.'); }
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try { main(process.argv.slice(2)); } catch(e) { console.error(e.message); process.exitCode=1; }
}

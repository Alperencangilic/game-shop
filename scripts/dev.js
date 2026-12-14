// Starts the API (4000) and the React app (5173) together. Ctrl+C stops both.
//
// Linux/macOS: each app runs in its own process group (detached), and on exit the WHOLE group is stopped.
// Killing only the `npm` wrapper would leave Vite and the API server running in the background, still
// holding ports 4000/5173, so the next `npm run dev` would fail with "port already in use".
import { spawn, spawnSync } from 'node:child_process';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const isWindows = process.platform === 'win32';
const apps = [
  { name: 'api', dir: 'server', port: 4000, color: '\x1b[33m' },
  { name: 'web', dir: 'client', port: 5173, color: '\x1b[36m' },
];

// Resolves true when nothing listens on the port yet
function portIsFree(port) {
  return new Promise((resolve) => {
    const tester = net.createServer();
    tester.once('error', () => resolve(false));
    tester.once('listening', () => tester.close(() => resolve(true)));
    tester.listen(port);
  });
}

// Warn before starting instead of failing with a long error from Express or Vite
for (const { name, port } of apps) {
  if (!(await portIsFree(port))) {
    console.error(`\nPort ${port} (${name}) is already in use - probably an old copy of Game Shop is still running.`);
    console.error(isWindows ? `Close the other terminal, or find it with: netstat -ano | findstr :${port}` : `See what uses it:  lsof -i :${port}\nStop it:           fuser -k ${port}/tcp`);
    process.exit(1);
  }
}

const children = apps.map(({ name, dir, color }) => {
  // shell: true lets Windows find npm.cmd; detached: own process group on Linux/macOS (see the top comment)
  const child = spawn('npm', ['run', 'dev'], { cwd: path.join(root, dir), shell: true, env: process.env, detached: !isWindows });
  const prefix = `${color}[${name}]\x1b[0m `;
  const forward = (stream, target) =>
    stream.on('data', (chunk) => {
      for (const line of chunk.toString().split(/\r?\n/)) if (line.trim()) target.write(prefix + line + '\n');
    });
  forward(child.stdout, process.stdout);
  forward(child.stderr, process.stderr);
  child.on('exit', (code) => {
    console.log(`${prefix}stopped (exit code ${code})`);
    shutdown();
  });
  return child;
});

// Stops one app together with everything it started (npm -> sh -> node/vite)
function stop(child) {
  try {
    if (isWindows) spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
    else process.kill(-child.pid, 'SIGTERM'); // minus = the whole process group
  } catch {
    // already stopped
  }
}

let stopping = false;
function shutdown() {
  if (stopping) return;
  stopping = true;
  for (const child of children) stop(child);
  setTimeout(() => process.exit(0), 500);
}
process.on('SIGINT', shutdown); // Ctrl+C
process.on('SIGTERM', shutdown); // kill <pid>
process.on('SIGHUP', shutdown); // terminal window (e.g. VS Code) closed

console.log('\nGame Shop is starting. Open http://localhost:5173 in Chrome or Edge.\n');

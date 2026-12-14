// Runs before `npm run setup`: stops early with a clear message when Node.js is too old.
// better-sqlite3 (database) needs Node 22+, Vite needs Node 20.19+, so 22 is the minimum for the whole project.
const MIN_MAJOR = 22;
const major = Number(process.versions.node.split('.')[0]);

if (major < MIN_MAJOR) {
  console.error(`\nGame Shop needs Node.js ${MIN_MAJOR} or newer, but this computer has ${process.version}.`);
  if (process.platform === 'linux') {
    // Ubuntu's own "nodejs" package is too old (22.04 -> v12, 24.04 -> v18), so install it from NodeSource
    console.error('On Ubuntu install Node.js 22 with:');
    console.error('  curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -');
    console.error('  sudo apt install -y nodejs\n');
  } else {
    console.error('Install the LTS version from https://nodejs.org (or run `nvm use` in this folder) and try again.\n');
  }
  process.exit(1);
}
console.log(`Node.js ${process.version} OK`);

import { spawnSync } from 'node:child_process';
import { accessSync, constants } from 'node:fs';

// Cargo needs a writable registry even when the toolchain is installed system-wide.
const env = { ...process.env };
if (env.CARGO_HOME) {
  try {
    accessSync(env.CARGO_HOME, constants.W_OK);
  } catch (error) {
    // Let Cargo create a missing custom home. For a read-only one, use ~/.cargo.
    if (['EACCES', 'EPERM', 'EROFS'].includes(error.code)) delete env.CARGO_HOME;
    else if (error.code !== 'ENOENT') throw error;
  }
}

const result = spawnSync('cargo', process.argv.slice(2), {
  cwd: new URL('../src-tauri/', import.meta.url),
  env,
  stdio: 'inherit',
});
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;

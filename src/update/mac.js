import { app } from 'electron';
import { spawn } from 'child_process';
import { promises as fs } from 'fs';
import path from 'path';
import { createInterface } from 'readline';

export const manualUpdate = process.platform === 'darwin';

export async function downloadMacUpdate() {
  const script = await fs.readFile(path.join(process.resourcesPath, 'install-mac.sh'), 'utf8');
  const bundle = path.resolve(app.getPath('exe'), '..', '..', '..');
  return new Promise((resolve, reject) => {
    const child = spawn('/bin/sh', ['-c', script, 'install-mac', bundle, `${process.pid}`], {
      detached: true,
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    child.unref();
    createInterface({ input: child.stdout }).on('line', (line) => {
      if (line === 'ready') resolve();
    });
    child.once('error', reject);
    child.once('exit', (code) => reject(new Error(`The update could not be downloaded (exit code ${code})`)));
  });
}

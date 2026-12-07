import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const root = process.cwd();
const source = resolve(root, 'public/icons/app-icon-1024.png');
const resources = resolve(root, 'resources');
const destination = resolve(resources, 'logo.png');

mkdirSync(resources, { recursive: true });
copyFileSync(source, destination);
console.log('Prepared Capacitor asset source:', destination);

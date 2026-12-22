import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { Script } from 'node:vm';

const client = new URL('../client/', import.meta.url);
const out = new URL('../dist/public/', import.meta.url);
const read = name => readFile(new URL('src/' + name, client), 'utf8');

// Keep the shaders editable while avoiding two extra requests on mobile.
const [vertex, fragment, renderer] = await Promise.all(
  ['kitchen.vert', 'kitchen.frag', 'engine.js'].map(read)
);
const scripts = {
  'engine.js': `const vert=${JSON.stringify(vertex)},frag=${JSON.stringify(fragment)};\n${renderer}`,
  'regions.js': await read('regions.js'),
  'main.js': await read('main.js')
};
for (const [filename, source] of Object.entries(scripts)) {
  new Script(source, { filename });
}

// Only ship public files. The original Replit uploads never enter the public root.
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(new URL('public/', client), out, { recursive: true });
await cp(new URL('index.html', client), new URL('index.html', out));
await cp(new URL('src/style.css', client), new URL('style.css', out));
for (const [filename, source] of Object.entries(scripts)) {
  await writeFile(new URL(filename, out), source);
}
console.log('Built Precision Plumbing & Tile in dist/public');

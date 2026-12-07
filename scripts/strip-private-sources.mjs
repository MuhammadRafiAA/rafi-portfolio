// @ts-nocheck
import { rm } from 'node:fs/promises';
import { resolve } from 'node:path';

const privateOutputPaths = [
  resolve('dist/previous_project/markdown')
];

for (const outputPath of privateOutputPaths) {
  await rm(outputPath, { recursive: true, force: true });
}

console.log('Removed Markdown source files from static output; original PDFs remain available for verified report actions.');

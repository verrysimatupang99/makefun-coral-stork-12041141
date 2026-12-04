import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { assertValidEntry } from './validate.ts';

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

export function writeEntry(text: string): void {
  assertValidEntry(text);
  mkdirSync(outputDirectory, { recursive: true });
  writeFileSync(join(outputDirectory, 'entry.txt'), text, 'utf8');
}

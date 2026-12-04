const MAX_ENTRY_CHARACTERS = 1000;
const MAX_ENTRY_BYTES = 1000;

export function assertValidEntry(text: string): void {
  const characters = [...text].length;
  const bytes = Buffer.byteLength(text, 'utf8');
  if (characters === 0 || text.trim().length === 0) {
    throw new Error('entry.txt must not be empty or whitespace');
  }
  if (characters > MAX_ENTRY_CHARACTERS) {
    throw new Error(`entry.txt has ${characters} characters; maximum is ${MAX_ENTRY_CHARACTERS}`);
  }
  if (bytes > MAX_ENTRY_BYTES) {
    throw new Error(`entry.txt has ${bytes} UTF-8 bytes; conservative limit is ${MAX_ENTRY_BYTES}`);
  }
}

// Local adapter. Accept mapped text only on stdin; never open paths, URLs or a network listener.
import process from 'node:process';
import { compare, summarize } from './src/compare.ts';

const maxBytes = 1_048_576;

async function readInput() {
  if (process.stdin.isTTY) throw new Error();
  const chunks = [];
  let size = 0;
  for await (const chunk of process.stdin) {
    size += chunk.length;
    if (size > maxBytes) throw new Error();
    chunks.push(chunk);
  }
  const input = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks)));
  if (input?.schema !== 'visiblegap.mapped-rows.v1' || Object.keys(input).length !== 3) throw new Error();
  return input;
}

try {
  const { left, right } = await readInput();
  console.log(JSON.stringify(summarize(compare(left, right))));
} catch {
  // A parser error may contain the actual input. Return only a fixed diagnostic.
  console.log(JSON.stringify({ error: 'invalid_mapped_rows', expected: 'visiblegap.mapped-rows.v1', maxBytes }));
  process.exitCode = 1;
}

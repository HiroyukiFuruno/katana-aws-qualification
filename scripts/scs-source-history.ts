import { expect } from 'bun:test';
import { createHash } from 'node:crypto';
import type { Question } from '../src/questions';

const current: Record<string, string> = {
  ja: 'f250875bdaf3dc046e35e75953e375370f35847399543e32bd00e459b4de07ba',
  en: '6b27013a4b27d17e17ac6b93beccfe83a5ce68b6356ea642eb6dd31e43d045d1',
  de: 'e8325e1882ffbb8d481ef1d7aef5d4cc19f7a158c3684cebf8b6420138730023',
  es: '5756d48b19792a9d479b17165fad8edee45e9528f7e58532cd5776d12a97168e',
  fr: 'ed10fca482f1caf35329099391e2fdf4bef9c8d733e9611ced2a875d0f6a0352',
  it: '28fb93a27703f0d9ea39d5b6d514d4780efb035fd04d52a3a6254e2303c7d73b',
  pt: 'f9d9685be2e66a927513e0df1d2466ecb20b32d95d6bd6cedb87f5c8b462eb7a',
  ko: 'c14e24763e258c43fcb2c61739234f14748b4cd64cba2afb61f5bde5b5ba5cdc',
  'zh-CN': '683b923827da49982dd17ea0641a126d739066b56f6f91d0afc1f735af070202',
  'zh-TW': 'b8c0bc97a26e217b95d2e7479e9b403b38cc0ec547993439fa451e2a496450f1',
};
const sha256 = (bytes: string) => createHash('sha256').update(bytes).digest('hex');

export async function verifySourceHistory(path: string, locale: string, previous: string) {
  const text = await Bun.file(path).text();
  expect(sha256(text)).toBe(current[locale]);
  const data: Question[] = JSON.parse(text);
  const archive = path.replace('full-mock-2026-11.json', 'archive-2026-12-26-depth.json');
  const old: Question[] = await Bun.file(archive).json();
  const byId = new Map(old.map((q) => [q.id, q]));
  expect(byId.size).toBe(4);
  expect(old).toHaveLength(byId.size);
  const prior = data.map((q) => {
    const original = byId.get(q.id);
    if (!original) return q;
    expect(original.source).toEqual(q.source);
    expect(original.revision + 1).toBe(q.revision);
    byId.delete(q.id);
    return original;
  });
  expect(byId.size).toBe(0);
  expect(sha256(`${JSON.stringify(prior, null, 2)}\n`)).toBe(previous);
  return data;
}

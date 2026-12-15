import { expect, test } from 'bun:test';
import { locales } from '../src/locales';
import { createLocalizedQuestionResolver } from '../src/progress/questionCatalog';

test('all previously missing revision 2 questions resolve in every locale', async () => {
  const ids = [
    'fund-cloud-106',
    'fund-cloud-109',
    'fund-cloud-110',
    'fund-cloud-112',
    'fund-network-101',
    'fund-dns-106',
    'fund-observe-111',
  ];
  const fetchAsset = (path: RequestInfo | URL) =>
    Promise.resolve(new Response(Bun.file(`public${String(path)}`)));
  for (const locale of locales) {
    const resolve = createLocalizedQuestionResolver(locale, fetchAsset);
    for (const id of ids) {
      const resolved = await resolve(id, 2);
      expect(resolved?.question.id, `${locale}/${id}`).toBe(id);
      expect(resolved?.question.revision, `${locale}/${id}`).toBe(2);
      expect(resolved?.question.prompt.trim(), `${locale}/${id}`).toBeTruthy();
      expect(
        resolved?.question.choices.every((choice) => choice.text.trim()),
        `${locale}/${id}`,
      ).toBe(true);
    }
  }
});

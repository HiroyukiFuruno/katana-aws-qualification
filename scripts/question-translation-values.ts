import assert from 'node:assert/strict';
import type { Locale } from '../src/locales';
import type { Question } from '../src/questions';

const yen = /(?:\d\s*(?:万|億)?円|[¥￥]\s*\d)/u;
const dollar = /(?:\$\s*\d|(?:\d|million)\s*(?:USD|dollars?|ドル|달러|美元))/iu;

// 縦横の組は一方が欠けても計算が成り立たない。解説に正しい寸法があっても設問の欠落を許さない。
export function checkValues(ja: string, translation: string, position: string) {
  const text = ja.normalize('NFKC');
  const target = translation.normalize('NFKC');
  if (yen.test(text) && !dollar.test(text))
    assert(!dollar.test(target), `${position} 円とドルの取り違え`);
  if (text.includes('万円')) assert(!target.includes('万円'), `${position} 円の単位が未翻訳です`);
  const size = /幅\s*(\d+)(?:\s*(?:px|画素|ピクセル))?[\s、,の]*高さ\s*(\d+)/giu;
  for (const [, width, height] of text.matchAll(size)) {
    const dimensions = target.match(/\d+/gu) ?? [];
    for (const value of [width, height])
      assert(
        dimensions.some((number) => number === value),
        `${position} 寸法の欠落 ${value}`,
      );
  }
}

export function checkTranslatedValues(ja: Question, q: Question, locale: Locale) {
  const label = `${q.id} ${locale}`;
  assert.equal(ja.id, q.id, label);
  checkValues(ja.prompt, q.prompt, `${label} 設問`);
  checkValues(ja.learning.reason, q.learning.reason, `${label} 総合解説`);
  for (const [i, choice] of q.choices.entries()) {
    const src = ja.choices[i];
    assert.equal(src.id, choice.id, label);
    checkValues(src.text, choice.text, `${label} ${choice.id}`);
    checkValues(src.explanation, choice.explanation, `${label} ${choice.id} 解説`);
  }
}

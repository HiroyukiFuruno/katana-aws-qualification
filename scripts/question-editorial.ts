import type { Locale } from '../src/locales';
import { type Question, validQuestionFormat } from '../src/questions';

export const minimum = 90;
const normalize = (value: string) =>
  value
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\s\p{P}]/gu, '');
const distinct = (values: string[]) => new Set(values.map(normalize)).size === values.length;
const numbers = [
  /(?:[2二]\s*つ|[两兩二2]\s*[个個项項种種点點组組条條]|[2두]\s*(?:개|가지|항목|단계|요소|규칙|설정)|\b(?:two|2|zwei|beiden|dos|due|deux|duas|dois)\b)/iu,
  /(?:[3三]\s*つ|[三3]\s*[个個项項种種点點组組条條]|[3세]\s*(?:개|가지|항목|단계|요소|규칙|설정)|\b(?:three|3|drei|tres|tre|trois|três)\b)/iu,
];
const instructions =
  /([二三23])\s*つ(?:を)?(?:選|挙)|(?:select|choose|elige|elija|selecciona|seleccione|selecione|sélectionnez|choisissez|wählen sie|scegli|seleziona|selezioni|escolha)\s+(two|three|zwei|drei|dos|tres|due|tre|deux|trois|duas|dois|três|[23])\b/giu;

function countMatches(q: Question, locale: Locale) {
  if (q.format) return true;
  const prompt = q.prompt.normalize('NFKC');
  const n = q.correct.length;
  // 本文中の拠点数などと、末尾の選択指示を区別する。
  for (const match of prompt.matchAll(instructions)) {
    const count = match[1] ?? match[2];
    if (!numbers[n - 2]?.test(match[1] ? count + 'つ' : count)) return false;
  }
  for (const match of prompt.matchAll(
    /(?:选出|选择|選擇|選取|選出)\s*([两兩二三23])(?=[项項个個種种组組條条。.]|$)/gu,
  )) {
    if (n !== (/[3三]/u.test(match[1]) ? 3 : 2)) return false;
  }
  if (locale === 'ja' && n > 1) {
    const request =
      prompt
        .split(/[。？?]/u)
        .filter(Boolean)
        .at(-1) ?? '';
    const count = request.match(/([23二三])\s*つ/gu)?.at(-1);
    return !!count && !!numbers[n - 2]?.test(count);
  }
  for (const m of prompt.matchAll(
    /(?:which|what|welche|quels?|quelles?|quali|qué|quais)\s+(two|three|zwei|drei|beiden|deux|trois|due|tre|dos|tres|duas|dois|três)\b/giu,
  )) {
    if (!numbers[n - 2]?.test(m[1])) return false;
  }
  for (const m of prompt.matchAll(/([두세23])\s*(?:개|가지)를?\s*선택/gu)) {
    if (n !== (/[3세]/u.test(m[1]) ? 3 : 2)) return false;
  }
  return n === 1 || !!numbers[n - 2]?.test(prompt);
}

export function assess(q: Question, original: Question, locale: Locale) {
  const deductions: Record<string, number> = {};
  const stem = (name: string, points: number) => {
    deductions['prompt.' + name] = points;
  };
  const response = (name: string, points: number) => {
    deductions['answer.' + name] = points;
  };
  const { prompt, choices, correct, learning } = q;
  const ids = choices.map((choice) => choice.id);
  const texts = choices.map((choice) => choice.text);
  const explanations = choices.map((choice) => choice.explanation);
  // 現在の配信言語にキリル文字を使う言語はない。見た目が似ている文字の混入も検出する。
  const cyrillic = /\p{Script=Cyrillic}/u;
  if ([q.title, prompt, ...(q.prompts ?? []).map((p) => p.text)].some((s) => cyrillic.test(s)))
    stem('script', 25);
  if (
    [...texts, ...explanations, learning?.reason, learning?.concept].some((s) => s && cyrillic.test(s))
  )
    response('script', 25);
  const compact = /^(?:ja|zh-|ko)/u.test(locale);
  if (normalize(prompt).length < (compact ? 25 : 45) || normalize(prompt) === normalize(q.title))
    stem('context', 25);
  if (!q.title.trim() || !q.category.trim() || !q.source.url.startsWith('https://')) stem('scope', 20);
  if (!countMatches(q, locale)) stem('count', 30);
  if (
    q.format !== original.format ||
    !validQuestionFormat(q) ||
    (!q.format && choices.length !== (correct.length === 1 ? 4 : 5))
  )
    stem('format', 25);
  if (locale === 'ja' && !q.format && !/か[。?？]|選|[？?]|挙げ/u.test(prompt)) stem('task', 20);
  if (locale === 'ja' && /選べ。$|選択せよ。$|挙げよ。$|選択。$/u.test(prompt)) stem('instruction', 5);
  if (locale === 'ja' && /。どれが適切か。$/u.test(prompt)) stem('generic', 5);
  if (prompt.length > (compact ? 215 : 525)) stem('density', 5);
  if (/正解は[ :：]*[A-E]|correct answer is [A-E]\b/iu.test(prompt)) stem('leak', 25);
  if (
    q.id !== original.id ||
    q.revision !== original.revision ||
    !correct.length ||
    new Set(correct).size !== correct.length ||
    !correct.every((key) => ids.includes(key)) ||
    correct.join() !== original.correct.join() ||
    ids.join() !== original.choices.map((c) => c.id).join()
  )
    response('key', 35);
  if (new Set(ids).size !== ids.length || !distinct(texts) || texts.some((t) => !t.trim()))
    response('options', 25);
  if (
    !distinct(explanations) ||
    choices.some(
      (c) =>
        !c.explanation.trim() ||
        normalize(c.text) === normalize(c.explanation) ||
        /^(?:正しい|誤り|正解|不正解|correct|incorrect|wrong)[.!。]?$/iu.test(c.explanation.trim()),
    )
  )
    response('rationale', 25);
  if (!learning?.reason.trim() || !learning.concept.trim()) response('learning', 20);
  if (locale === 'ja' && explanations.some((e) => e.trim().length < 8)) response('fragment', 15);
  if (locale === 'ja' && explanations.some((e) => e.startsWith('正しい。'))) response('verdict', 5);
  if (learning && explanations.includes(learning.reason)) response('repetition', 5);
  const lengths = texts.map((t) => t.length).sort((a, b) => a - b);
  if (lengths[lengths.length - 1] > 3 * lengths[Math.floor(lengths.length / 2)])
    response('imbalance', 5);
  const total = (prefix: string) =>
    Math.max(
      0,
      100 -
        Object.entries(deductions).reduce(
          (sum, [key, points]) => sum + (key.startsWith(prefix) ? points : 0),
          0,
        ),
    );
  const question = total('prompt.');
  const answer = total('answer.');
  return { prompt: question, answer, pass: question >= minimum && answer >= minimum, deductions };
}

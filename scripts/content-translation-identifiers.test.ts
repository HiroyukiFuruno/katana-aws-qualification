import { expect, test } from 'bun:test';
import { validateTranslation } from './content-translation-validation';
import { translationIdentifiers } from './translation-identifiers';

test('translation preserves standalone API actions and snake_case field names', () => {
  const source = { text: 'ReportBatchItemFailuresを有効にし、tenant_idを返す。' };
  expect(() =>
    validateTranslation(
      source,
      { text: 'Activez ReportBatchItemFailures et renvoyez tenant_id.' },
      'fr',
      'identifier',
    ),
  ).not.toThrow();
  expect(() =>
    validateTranslation(source, { text: 'Use ReportBatchItemsFailure and tenant_id.' }, 'en', 'api'),
  ).toThrow('technical token lost: ReportBatchItemFailures');
  expect(() =>
    validateTranslation(source, { text: 'Use ReportBatchItemFailures and tenantId.' }, 'en', 'field'),
  ).toThrow('technical token lost: tenant_id');
});

test('Redshift RG and RA3 are required technical identifiers', () => {
  const source = 'RedshiftのRGまたはRA3ノードを選択する。';
  expect(() =>
    validateTranslation(source, 'Select the Redshift RG or RA3 node.', 'en', 'redshift'),
  ).not.toThrow();
  expect(() => validateTranslation(source, 'Select the Redshift RA3 node.', 'en', 'redshift')).toThrow(
    'technical token lost: RG',
  );
  expect(() => validateTranslation(source, 'Select the Redshift RG node.', 'en', 'redshift')).toThrow(
    'technical token lost: RA3',
  );
  expect(translationIdentifiers(source)).toEqual(['RG', 'RA3']);
});

test('RG and RA3 remain out of scope for non-Redshift text', () => {
  expect(translationIdentifiers('RG eligibility is documented.')).not.toContain('RG');
  expect(translationIdentifiers('RA3 eligibility is documented.')).not.toContain('RA3');
});

test('S3 is preserved as a standalone AWS service identifier', () => {
  const source = { prompt: 'Amazon S3 に保存する。', choices: [{ id: 'A', text: 'S3を使う。' }] };
  expect(() =>
    validateTranslation(
      source,
      { prompt: 'Store it.', choices: [{ id: 'A', text: 'Use S3.' }] },
      'en',
      's3',
    ),
  ).not.toThrow();
  expect(() =>
    validateTranslation(
      source,
      { prompt: 'Store it.', choices: [{ id: 'A', text: 'Use cloud storage.' }] },
      'en',
      's3',
    ),
  ).toThrow('technical token lost in question context: S3');
});

test('ignores S3 that exists only in hidden question metadata', () => {
  const source = {
    id: 'question-S3',
    prompt: 'Use storage.',
    choices: [{ id: 'S3', text: 'Use storage.' }],
  };
  const translated = {
    id: 'question-S3',
    prompt: 'Speichern.',
    choices: [{ id: 'S3', text: 'Speichern.' }],
  };
  expect(() => validateTranslation(source, translated, 'de', 'hidden-metadata')).not.toThrow();
});

test('rejects S3 loss from visible text even when translated metadata still contains S3', () => {
  const source = {
    id: 'question-S3',
    prompt: 'Amazon S3 を使う。',
    choices: [{ id: 'A', text: 'S3を使う。' }],
    source: { url: 'https://example.test/s3' },
  };
  const translated = {
    id: 'question-S3',
    prompt: 'Speichern.',
    choices: [{ id: 'A', text: 'Speichern.' }],
    source: { url: 'https://example.test/s3' },
  };
  expect(() => validateTranslation(source, translated, 'de', 'visible-s3')).toThrow(
    'technical token lost in question context: S3',
  );
});

test('keeps the AIP-C01 S3 Vectors question identity across corrected locales', async () => {
  const source = (await Bun.file('public/courses/aip-c01/full-mock-2026-11.json').json())[228];
  expect(source.id).toBe('aip-c01-d1-073');
  expect(source.prompt).toContain('Amazon S3 Vectors');
  const identity = {
    id: source.id,
    correct: source.correct,
    choices: source.choices.map((choice: { id: string }) => choice.id),
  };
  for (const locale of ['de', 'en', 'es', 'fr', 'it', 'pt']) {
    const translated = (
      await Bun.file(`public/translations/${locale}/courses/aip-c01/full-mock-2026-11.json`).json()
    )[228];
    expect({
      id: translated.id,
      correct: translated.correct,
      choices: translated.choices.map((choice: { id: string }) => choice.id),
    }).toEqual(identity);
    expect(translated.prompt).toContain('S3 Vectors');
  }
});

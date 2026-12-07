import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { glossary } from '../src/glossary';
import type { Locale } from '../src/locales';
import {
  paragraphManifestFor,
  stepIdForReached,
} from '../src/qualificationLearning/qualificationPosition';
import { qualificationSlides } from '../src/qualificationLearning/slideSteps';
import type { StudyUnit } from '../src/qualificationLearning/types';

test('AIF learning resumes the previously reached service explanation in every locale', () => {
  const manifest = paragraphManifestFor('aif-c01', 'ai-ml-fundamentals');
  const locales: Locale[] = ['ja', 'en', 'de', 'es', 'fr', 'it', 'ko', 'pt', 'zh-CN', 'zh-TW'];
  for (const locale of locales) {
    const path = `src/qualificationLearning/content/aif-c01/${locale}/ai-ml-fundamentals.json`;
    const unit = JSON.parse(readFileSync(path, 'utf8')) as StudyUnit;
    const slides = qualificationSlides(unit, locale);
    for (const saved of ['paragraph:lifecycle:p2', 'paragraph:lifecycle:legacy-2']) {
      const id = stepIdForReached(
        unit,
        slides.map((slide) => slide.id),
        [saved],
        manifest,
      );
      const slide = slides.find((item) => item.id === id);
      expect(slide?.kind).toBe('reading');
      if (slide?.kind !== 'reading') throw new Error(`Missing reading slide: ${locale}, ${saved}`);
      expect(slide.paragraphs.join(' ')).toContain('Amazon Transcribe');
    }
  }
});

test('AI 教材で追加した用語はすべての言語から用語集へたどれる', () => {
  const required = [
    'Deep learning',
    'Neural network',
    'Clustering',
    'Business rules',
    'Training data',
    'Evaluation data',
    'Serverless inference',
    'Generative AI',
    'AI agent',
    'Foundation model',
    'Accuracy',
    'Precision',
    'Recall',
    'F1 score',
  ];
  const known = new Set(glossary.map(({ term }) => term));
  for (const locale of ['ja', 'en', 'de', 'es', 'fr', 'it', 'ko', 'pt', 'zh-CN', 'zh-TW']) {
    const path = `src/qualificationLearning/content/aif-c01/${locale}/ai-ml-fundamentals.json`;
    const unit = JSON.parse(readFileSync(path, 'utf8')) as StudyUnit;
    for (const term of required) {
      expect(known.has(term)).toBe(true);
      expect(unit.glossaryTerms).toContain(term);
    }
  }
});

import type { Locale } from '../src/locales';
import { validateTranslation } from './content-translation-validation';
import type { HistoricalDelivery } from './history-resume-prototype';

export function validateHistoricalVisibleTranslation(
  source: HistoricalDelivery,
  translated: HistoricalDelivery,
  locale: Locale,
) {
  for (const [stepIndex, step] of source.steps.entries()) {
    const current = translated.steps[stepIndex];
    if (!current) throw new Error(`Missing historical step: ${stepIndex}`);
    for (const [blockIndex, block] of step.blocks.entries()) {
      const translatedBlock = current.blocks[blockIndex];
      if (!translatedBlock) throw new Error(`Missing historical block: ${stepIndex}/${blockIndex}`);
      validateTranslation(
        { label: block.label, text: block.text },
        { label: translatedBlock.label, text: translatedBlock.text },
        locale,
        `${source.unit.id}:${locale}:step:${stepIndex}:${blockIndex}`,
      );
    }
  }
  const sourceQuestions = [...source.checkpoints, ...source.finalQuestions];
  const translatedQuestions = [...translated.checkpoints, ...translated.finalQuestions];
  for (const [index, question] of sourceQuestions.entries()) {
    const translatedQuestion = translatedQuestions[index];
    validateTranslation(
      {
        id: question.id,
        revision: question.revision,
        version: question.version,
        prompt: question.prompt,
        choices: question.choices.map(({ id, text, explanation }) => ({ id, text, explanation })),
        correct: question.correct,
        requiredChoices: question.requiredChoices,
        selectionPolarity: question.selectionPolarity,
      },
      translatedQuestion && {
        id: translatedQuestion.id,
        revision: translatedQuestion.revision,
        version: translatedQuestion.version,
        prompt: translatedQuestion.prompt,
        choices: translatedQuestion.choices.map(({ id, text, explanation }) => ({
          id,
          text,
          explanation,
        })),
        correct: translatedQuestion.correct,
        requiredChoices: translatedQuestion.requiredChoices,
        selectionPolarity: translatedQuestion.selectionPolarity,
      },
      locale,
      `${source.unit.id}:${locale}:question:${index}`,
    );
  }
}

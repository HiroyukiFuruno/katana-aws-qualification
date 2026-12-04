import type { HistoricalDelivery } from './history-resume-prototype';

export function validateTranslation(base: HistoricalDelivery, translated: HistoricalDelivery) {
  const hasText = (delivery: HistoricalDelivery) =>
    delivery.steps.every((step) =>
      step.blocks.every((block) => block.text.trim() && block.contentRef.trim()),
    ) &&
    [...delivery.checkpoints, ...delivery.finalQuestions].every(
      (question) => question.prompt.trim() && question.choices.every((choice) => choice.text.trim()),
    );
  if (!hasText(base) || !hasText(translated))
    throw new Error('Historical translation text is unavailable.');
  if (
    translated.unit.id !== base.unit.id ||
    translated.contentVersion !== base.contentVersion ||
    translated.contentHash !== base.contentHash ||
    translated.catalogHash !== base.catalogHash ||
    translated.steps.length !== base.steps.length ||
    translated.checkpoints.length !== base.checkpoints.length ||
    translated.finalQuestions.length !== base.finalQuestions.length
  )
    throw new Error('Historical translation identity is unavailable.');
  for (const [index, step] of base.steps.entries())
    if (
      translated.steps[index]?.id !== step.id ||
      translated.steps[index]?.kind !== step.kind ||
      translated.steps[index]?.blocks.length !== step.blocks.length ||
      translated.steps[index]?.blocks.some(
        (block, blockIndex) => block.contentRef !== step.blocks[blockIndex]?.contentRef,
      )
    )
      throw new Error('Historical translation step identity is unavailable.');
  const before = [...base.checkpoints, ...base.finalQuestions];
  const after = [...translated.checkpoints, ...translated.finalQuestions];
  for (const [index, question] of before.entries()) {
    const current = after[index];
    if (
      !current ||
      current.id !== question.id ||
      current.revision !== question.revision ||
      current.version !== question.version ||
      current.requiredChoices !== question.requiredChoices ||
      current.selectionPolarity !== question.selectionPolarity ||
      current.choices.map(({ id }) => id).join('\0') !==
        question.choices.map(({ id }) => id).join('\0') ||
      current.correct.join('\0') !== question.correct.join('\0')
    )
      throw new Error('Historical translation question identity is unavailable.');
  }
}

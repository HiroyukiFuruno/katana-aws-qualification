import type { HistoricalDelivery, HistoricalFinalSession } from './history-resume-prototype';
import { gradeHistorical } from './history-resume-source';

export function restoreHistoricalFinal(delivery: HistoricalDelivery, session: HistoricalFinalSession) {
  if (session.state === 'submitted') throw new Error('Historical submitted sessions are unsupported.');
  if (
    session.unitId !== delivery.unit.id ||
    session.contentVersion !== delivery.contentVersion ||
    session.catalogHash !== delivery.catalogHash
  )
    throw new Error('Historical session version is unavailable.');
  const responses = Object.entries(session.responses).map(([position, response]) => {
    if (!/^(0|[1-9]\d*)$/.test(position) || Number(position) >= delivery.finalQuestions.length)
      throw new Error('Historical response position is unavailable.');
    const question = delivery.finalQuestions[Number(position)];
    if (
      !question ||
      response.questionRef.questionId !== question.id ||
      response.questionRef.revision !== question.revision ||
      response.questionRef.sourceVersion !== question.version ||
      new Set(response.selected).size !== response.selected.length ||
      response.selected.some((id) => !question.choices.some((choice) => choice.id === id))
    )
      throw new Error('Historical response identity is unavailable.');
    return {
      position: Number(position),
      question,
      ...response,
      correct: gradeHistorical(question.requiredChoices, question.correct, response.selected),
    };
  });
  return { delivery, session, responses };
}

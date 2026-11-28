export type Choice = {
  id: string;
  text: string;
};

export type DecisionQuestion = {
  id: string;
  skillId: string;
  scenario: string;
  actions: Choice[];
  reasons: Choice[];
  accepted: { actionId: string; reasonId: string }[];
  explanation: string;
};

export type DecisionAnswer = {
  actionId: string;
  reasonId: string;
};

export type DecisionResult = 'correct' | 'incorrect' | 'incomplete';

export type ServiceCompletion = {
  complete: boolean;
  missingSkillIds: string[];
};

function assertNonEmptyId(value: string, label: string) {
  if (value.trim() === '') {
    throw new Error(`${label} must not be empty`);
  }
}

function assertUniqueIds(choices: readonly Choice[], label: string) {
  const ids = new Set<string>();
  for (const choice of choices) {
    assertNonEmptyId(choice.id, `${label} id`);
    if (ids.has(choice.id)) {
      throw new Error(`duplicate ${label} id: ${choice.id}`);
    }
    ids.add(choice.id);
  }
  return ids;
}

function assertValidQuestion(question: DecisionQuestion) {
  assertNonEmptyId(question.id, 'question id');
  assertNonEmptyId(question.skillId, 'skill id');
  const actionIds = assertUniqueIds(question.actions, 'action');
  const reasonIds = assertUniqueIds(question.reasons, 'reason');

  if (question.accepted.length === 0) {
    throw new Error(`question ${question.id} must have an accepted pair`);
  }

  const pairs = new Set<string>();
  for (const pair of question.accepted) {
    if (!actionIds.has(pair.actionId)) {
      throw new Error(`unknown action id: ${pair.actionId}`);
    }
    if (!reasonIds.has(pair.reasonId)) {
      throw new Error(`unknown reason id: ${pair.reasonId}`);
    }
    const pairId = `${pair.actionId}\u0000${pair.reasonId}`;
    if (pairs.has(pairId)) {
      throw new Error(`duplicate accepted pair: ${pair.actionId}/${pair.reasonId}`);
    }
    pairs.add(pairId);
  }
}

/**
 * Grades a single authored pairing. Action and reason are inseparable: an
 * action from one accepted pair cannot be combined with a reason from another.
 */
export function evaluateDecision(question: DecisionQuestion, answer: DecisionAnswer): DecisionResult {
  assertValidQuestion(question);

  if (answer.actionId.trim() === '' || answer.reasonId.trim() === '') {
    return 'incomplete';
  }

  return question.accepted.some(
    (pair) => pair.actionId === answer.actionId && pair.reasonId === answer.reasonId,
  )
    ? 'correct'
    : 'incorrect';
}

/**
 * The caller supplies only the independently verified questions for one
 * assessment purpose (for example, initial completion or later retention).
 * Practice questions are therefore not graded by this function unless the
 * caller explicitly includes them in `verifiedQuestions`.
 */
export function assessServiceCompletion(
  requiredSkillIds: readonly string[],
  verifiedQuestions: readonly DecisionQuestion[],
  submittedAnswers: Readonly<Record<string, DecisionAnswer | undefined>>,
): ServiceCompletion {
  const required = new Set<string>();
  for (const skillId of requiredSkillIds) {
    assertNonEmptyId(skillId, 'required skill id');
    if (required.has(skillId)) {
      throw new Error(`duplicate required skill id: ${skillId}`);
    }
    required.add(skillId);
  }

  const questionIds = new Set<string>();
  const correctSkills = new Set<string>();
  for (const question of verifiedQuestions) {
    assertValidQuestion(question);
    if (questionIds.has(question.id)) {
      throw new Error(`duplicate question id: ${question.id}`);
    }
    questionIds.add(question.id);

    if (!required.has(question.skillId)) {
      throw new Error(`question ${question.id} has an unrequired skill id: ${question.skillId}`);
    }

    const answer = submittedAnswers[question.id];
    if (answer !== undefined && evaluateDecision(question, answer) === 'correct') {
      correctSkills.add(question.skillId);
    }
  }

  const missingSkillIds = requiredSkillIds.filter((skillId) => !correctSkills.has(skillId));
  return { complete: missingSkillIds.length === 0, missingSkillIds };
}

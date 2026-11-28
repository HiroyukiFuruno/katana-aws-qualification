import { expect, test } from 'bun:test';
import {
  assessServiceCompletion,
  type DecisionQuestion,
  evaluateDecision,
} from '../src/applied/serviceLessons/assessment';

const question: DecisionQuestion = {
  id: 'iam-private-prefix',
  skillId: 'iam-effective-permissions',
  scenario: 'S3 returns HTTP 403 for a private object.',
  actions: [
    { id: 'inspect-policies', text: 'Inspect the effective policies.' },
    { id: 'expand-access', text: 'Grant access to every object.' },
  ],
  reasons: [
    { id: 'request-reached-s3', text: 'A 403 is an authorization result.' },
    { id: 'route-is-missing', text: 'The route must be missing.' },
  ],
  accepted: [{ actionId: 'inspect-policies', reasonId: 'request-reached-s3' }],
  explanation: 'The request reached S3, so assess authorization.',
};

const multiPairQuestion: DecisionQuestion = {
  ...question,
  id: 'vpc-two-valid-diagnoses',
  skillId: 'vpc-egress',
  accepted: [
    { actionId: 'inspect-policies', reasonId: 'request-reached-s3' },
    { actionId: 'expand-access', reasonId: 'route-is-missing' },
  ],
};

test('evaluates only an authored accepted action and reason pair', () => {
  expect(
    evaluateDecision(question, {
      actionId: 'inspect-policies',
      reasonId: 'request-reached-s3',
    }),
  ).toBe('correct');
  expect(
    evaluateDecision(question, {
      actionId: 'inspect-policies',
      reasonId: 'route-is-missing',
    }),
  ).toBe('incorrect');
});

test('supports qualification-style questions with multiple explicitly valid pairs', () => {
  expect(
    evaluateDecision(multiPairQuestion, {
      actionId: 'expand-access',
      reasonId: 'route-is-missing',
    }),
  ).toBe('correct');
  expect(
    evaluateDecision(multiPairQuestion, {
      actionId: 'inspect-policies',
      reasonId: 'route-is-missing',
    }),
  ).toBe('incorrect');
});

test('does not score a partial answer as an incorrect completed answer', () => {
  expect(evaluateDecision(question, { actionId: 'inspect-policies', reasonId: '' })).toBe('incomplete');
  expect(evaluateDecision(question, { actionId: '', reasonId: 'request-reached-s3' })).toBe(
    'incomplete',
  );
});

test('completes only when every required skill has a correct constrained question', () => {
  const vpcQuestion: DecisionQuestion = {
    ...multiPairQuestion,
    id: 'vpc-route',
  };

  expect(
    assessServiceCompletion(['iam-effective-permissions', 'vpc-egress'], [question, vpcQuestion], {
      'iam-private-prefix': { actionId: 'inspect-policies', reasonId: 'request-reached-s3' },
      'vpc-route': { actionId: 'expand-access', reasonId: 'route-is-missing' },
    }),
  ).toEqual({ complete: true, missingSkillIds: [] });

  expect(
    assessServiceCompletion(['iam-effective-permissions', 'vpc-egress'], [question, vpcQuestion], {
      'iam-private-prefix': { actionId: 'inspect-policies', reasonId: 'request-reached-s3' },
    }),
  ).toEqual({ complete: false, missingSkillIds: ['vpc-egress'] });
});

test('rejects invalid authored and tampered contracts visibly', () => {
  expect(() =>
    evaluateDecision(
      { ...question, actions: [question.actions[0], question.actions[0]] },
      {
        actionId: 'inspect-policies',
        reasonId: 'request-reached-s3',
      },
    ),
  ).toThrow('duplicate action id');

  expect(() =>
    assessServiceCompletion(['iam-effective-permissions'], [question, { ...question }], {}),
  ).toThrow('duplicate question id');

  expect(() =>
    evaluateDecision(
      { ...question, accepted: [{ actionId: 'missing', reasonId: 'request-reached-s3' }] },
      {
        actionId: 'missing',
        reasonId: 'request-reached-s3',
      },
    ),
  ).toThrow('unknown action id');
});

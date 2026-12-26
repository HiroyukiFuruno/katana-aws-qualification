import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { locales } from '../src/locales';
import { machineLearningEngineerCourse } from '../src/machineLearningEngineerCourse';
import { sourceLocaleOf } from '../src/questionSourceLocale';
import type { Question } from '../src/questions';

// AWS::SageMaker::EndpointConfig の Ref は設定名ではなく ARN を返す。
// https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-resource-sagemaker-endpointconfig.html#aws-resource-sagemaker-endpointconfig-return-values
test.each(locales)('EndpointConfigName の参照式と ARN の解説が %s でも対応する', (locale) => {
  const bank = machineLearningEngineerCourse.mock;
  const root = sourceLocaleOf(bank) === locale ? 'public' : `public/translations/${locale}`;
  const questions: Question[] = JSON.parse(readFileSync(`${root}/${bank}`, 'utf8'));
  const q = questions.find((entry) => entry.id === 'mla-c01-d3-019');
  if (!q) throw new Error('mla-c01-d3-019');
  const answers = q.choices.filter((choice) => q.correct.includes(choice.id));
  expect(answers).toHaveLength(1);
  expect(answers[0].text).toContain('!GetAtt ServingConfig.EndpointConfigName');
  const ref = q.choices.filter((choice) => choice.text.includes('!Ref ServingConfig'));
  expect(ref).toHaveLength(1);
  expect(q.correct).not.toContain(ref[0].id);
  expect(ref[0].explanation).toContain('ARN');
  expect(q.learning?.reason).toContain('Fn::GetAtt');
});

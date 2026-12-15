import { questionAdditionalSources } from '../src/questionAdditionalSources';
import { sourceDocumentationUrl } from '../src/sourceDocumentationUrl';
import type { Question } from './fundamentals-audit-gate-core';

export const officialSource = (url: string) =>
  /^https:\/\/(?:www\.rfc-editor\.org|docs\.aws\.amazon\.com|aws\.amazon\.com)\//.test(url);
export const displaySources = (question: Question) =>
  (question.source ? [question.source] : [])
    .concat(question.references ?? [], questionAdditionalSources(question))
    .map((source) => ({ originalUrl: source.url, displayUrl: sourceDocumentationUrl(source.url) }));

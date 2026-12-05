import assert from 'node:assert/strict';
import type { StudyUnit } from '../src/qualificationLearning/types.ts';

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#x27;');

export function checkStaticQualificationOverview(
  html: string,
  path: string,
  title: string,
  overview: string,
  unit?: StudyUnit,
  requireMarker = true,
) {
  if (requireMarker) assert(html.includes('data-static-overview="true"'), path);
  assert(html.includes(`<h1>${escapeHtml(title)}</h1>`), path);
  assert(html.includes(escapeHtml(overview)), path);
  assert(!html.includes('data-figure='), path);
  assert(!html.includes('<form') && !html.includes('<input'), path);
  assert(!html.includes('qualification-checkpoint-title'), path);
  assert(!html.includes('qualification-related'), path);
  if (!unit) return;
  for (const section of unit.sections) {
    assert(!html.includes(escapeHtml(section.title)), `${path}/${section.id}`);
    for (const paragraph of section.paragraphs)
      assert(!html.includes(escapeHtml(paragraph)), `${path}/${section.id}`);
  }
  for (const checkpoint of unit.checkpoints) {
    assert(!html.includes(escapeHtml(checkpoint.prompt)), `${path}/${checkpoint.id}`);
    for (const choice of checkpoint.choices)
      assert(!html.includes(escapeHtml(choice.text)), `${path}/${checkpoint.id}/${choice.id}`);
  }
}

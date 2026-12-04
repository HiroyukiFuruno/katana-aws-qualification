import manifestData from './qualificationParagraphManifest.json' with { type: 'json' };
import type { StudyUnit } from './types';

export type ParagraphManifest = {
  version: 1;
  sections: Array<{
    sectionId: string;
    nextId: number;
    paragraphs: Array<{ id: string; status: 'active' | 'deleted' }>;
  }>;
};
export function paragraphManifestFor(courseId: string, unitId: string): ParagraphManifest {
  const item = (manifestData as unknown as { units?: Record<string, ParagraphManifest> }).units?.[
    `${courseId}/${unitId}`
  ];
  if (!item) throw new Error(`Paragraph manifest is missing: ${courseId}/${unitId}`);
  return item;
}
export function serializeParagraphManifest(manifest: ParagraphManifest) {
  return JSON.stringify(manifest);
}
export function readParagraphManifest(raw: string): ParagraphManifest {
  const value: unknown = JSON.parse(raw);
  if (!value || typeof value !== 'object' || (value as { version?: unknown }).version !== 1)
    throw new Error('Invalid paragraph manifest.');
  const sections = (value as { sections?: unknown }).sections;
  if (!Array.isArray(sections)) throw new Error('Invalid paragraph manifest.');
  const seen = new Set<string>();
  for (const section of sections) {
    if (!section || typeof section !== 'object') throw new Error('Invalid paragraph manifest.');
    const item = section as { sectionId?: unknown; nextId?: unknown; paragraphs?: unknown };
    if (
      typeof item.sectionId !== 'string' ||
      !Number.isSafeInteger(item.nextId) ||
      !Array.isArray(item.paragraphs)
    )
      throw new Error('Invalid paragraph manifest.');
    for (const paragraph of item.paragraphs) {
      if (!paragraph || typeof paragraph !== 'object') throw new Error('Invalid paragraph manifest.');
      const entry = paragraph as { id?: unknown; status?: unknown };
      if (typeof entry.id !== 'string' || !['active', 'deleted'].includes(String(entry.status)))
        throw new Error('Invalid paragraph manifest.');
      const key = `${item.sectionId}:${entry.id}`;
      if (seen.has(key)) throw new Error('Invalid paragraph manifest.');
      seen.add(key);
    }
  }
  return value as ParagraphManifest;
}
export function createParagraphManifest(unit: StudyUnit): ParagraphManifest {
  return {
    version: 1,
    sections: unit.sections.map((section) => ({
      sectionId: section.id,
      nextId: section.paragraphs.length + 1,
      paragraphs: section.paragraphs.map((_, index) => ({
        id: `p${index + 1}`,
        status: 'active' as const,
      })),
    })),
  };
}
export function applyParagraphManifest(
  unit: StudyUnit,
  previous: ParagraphManifest,
  mapping: Record<string, Array<string | undefined>>,
): ParagraphManifest {
  const sections = unit.sections.map((section) => {
    const used = new Set<string>();
    const old = previous.sections.find((item) => item.sectionId === section.id);
    const indexes = mapping[section.id] ?? [];
    let nextId = old?.nextId ?? 1;
    const paragraphs = section.paragraphs.map((_, index) => {
      const existing = old?.paragraphs.find(
        (item) => item.id === indexes[index] && item.status === 'active',
      );
      if (existing && !used.has(existing.id)) {
        used.add(existing.id);
        return existing;
      }
      const id = `p${nextId++}`;
      used.add(id);
      return { id, status: 'active' as const };
    });
    const retired = (old?.paragraphs ?? [])
      .filter(({ id }) => !used.has(id))
      .map(({ id }) => ({ id, status: 'deleted' as const }));
    return { sectionId: section.id, nextId, paragraphs: [...paragraphs, ...retired] };
  });
  return { version: 1, sections };
}

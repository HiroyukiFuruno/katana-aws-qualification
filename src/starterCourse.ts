import type { Certification, Course } from './certificationTypes';

const uniqueCounts: Record<string, number> = {
  'aif-c01': 9,
};

export function starterCourse(certification: Certification): Course {
  const legacyId = certification.id === 'sap-c03' ? 'sap-c02' : certification.id;
  const mock = `courses/${certification.id}/mock-2026-11.json`;
  const professional = certification.id === 'sap-c03';
  const count = uniqueCounts[certification.id] ?? 10;

  return {
    practice: [{ path: mock, label: professional ? 'saaFull' : 'shortExam' }],
    mock,
    archives: [
      `courses/${legacyId}/questions.json`,
      ...(professional
        ? [
            'courses/sap-c03/archive-2026-11-21.json',
            'courses/sap-c03/archive-2026-12-26-depth.json',
            'courses/sap-c03/archive-2026-12-26-full.json',
          ]
        : []),
    ],
    examStorageId: legacyId,
    exam: professional
      ? {
          minutes: 180,
          distribution: {
            クラウドアーキテクチャ: 19,
            'セキュリティ・コンプライアンス・ガバナンス': 19,
            コスト最適化: 11,
            'レジリエンス・移行・事業継続': 11,
            '運用上の優秀性・自動化': 15,
          },
        }
      : { minutes: count * 2, distribution: { [certification.focus]: count } },
    fixedExamFromBlueprint: professional,
    reviewedMock: professional ? true : undefined,
    setSize: 4,
  };
}

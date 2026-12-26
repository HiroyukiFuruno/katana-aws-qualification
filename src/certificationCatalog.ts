import { cloudOpsCourse, developerCourse } from './certificationCourses.ts';
import type { Certification } from './certificationTypes';
import { cloudPractitionerCourse } from './cloudPractitionerCourse.ts';
import sourceContent from './content/ja.json' with { type: 'json' };
import { saaExamQuestionIds } from './saaExamQuestionIds.ts';

export const catalog: Certification[] = [
  {
    id: 'clf-c02',
    name: sourceContent.certifications['clf-c02'].name,
    level: '基礎',
    skills: ['fundamentals'],
    focus: sourceContent.certifications['clf-c02'].focus,
    course: cloudPractitionerCourse,
  },
  {
    id: 'aif-c01',
    name: sourceContent.certifications['aif-c01'].name,
    level: '基礎',
    skills: ['ai'],
    focus: sourceContent.certifications['aif-c01'].focus,
    course: {
      practice: [{ path: 'courses/aif-c01/mock-2026-11.json', label: 'saaFull' }],
      mock: 'courses/aif-c01/mock-2026-11.json',
      archives: [
        'courses/aif-c01/questions.json',
        'courses/aif-c01/archive-2026-12-context.json',
        'courses/aif-c01/archive-2026-12-26-depth.json',
      ],
      exam: {
        minutes: 90,
        distribution: {
          'AI・MLの基礎': 13,
          生成AIの基礎: 16,
          基盤モデルの応用: 18,
          責任あるAI: 9,
          AIのセキュリティとガバナンス: 9,
        },
      },
      fixedExamFromBlueprint: true,
      reviewedMock: true,
    },
  },
  {
    id: 'saa-c03',
    name: sourceContent.certifications['saa-c03'].name,
    level: 'アソシエイト',
    skills: ['architecture', 'security', 'networking', 'fundamentals'],
    focus: sourceContent.certifications['saa-c03'].focus,
    course: {
      practice: [
        { path: 'courses/saa-c03/mock-questions.json', label: 'saaFull', fixedCount: 65 },
        { path: 'courses/saa-c03/questions.json', label: 'awsSample' },
        { path: 'courses/saa-c03/extra-questions.json', label: 'saaShort' },
      ],
      mock: 'courses/saa-c03/mock-questions.json',
      archives: [
        'courses/saa-c03/mock-questions-v1.json',
        'courses/saa-c03/archive-2026-11-21.json',
        'courses/saa-c03/archive-2026-12-23-content.json',
        'courses/saa-c03/archive-2026-12-26-depth.json',
      ],
      exam: {
        minutes: 130,
        questionIds: saaExamQuestionIds,
        distribution: { セキュリティ: 19, レジリエンス: 17, パフォーマンス: 16, コスト最適化: 13 },
      },
      reviewedMock: true,
    },
  },
  {
    id: 'dva-c03',
    name: sourceContent.certifications['dva-c03'].name,
    level: 'アソシエイト',
    skills: ['development', 'security'],
    focus: sourceContent.certifications['dva-c03'].focus,
    course: developerCourse,
  },
  {
    id: 'soa-c03',
    name: sourceContent.certifications['soa-c03'].name,
    level: 'アソシエイト',
    skills: ['operations', 'networking', 'architecture'],
    focus: sourceContent.certifications['soa-c03'].focus,
    course: cloudOpsCourse,
  },
  {
    id: 'dea-c01',
    name: sourceContent.certifications['dea-c01'].name,
    level: 'アソシエイト',
    skills: ['data', 'security'],
    focus: sourceContent.certifications['dea-c01'].focus,
  },
  {
    id: 'mla-c01',
    name: sourceContent.certifications['mla-c01'].name,
    level: 'アソシエイト',
    skills: ['ai', 'data', 'operations'],
    focus: sourceContent.certifications['mla-c01'].focus,
  },
  {
    id: 'sap-c03',
    name: sourceContent.certifications['sap-c03'].name,
    level: 'プロフェッショナル',
    skills: ['architecture', 'networking', 'security', 'operations'],
    focus: sourceContent.certifications['sap-c03'].focus,
    buildsOn: ['saa-c03'],
  },
  {
    id: 'dop-c02',
    name: sourceContent.certifications['dop-c02'].name,
    level: 'プロフェッショナル',
    skills: ['operations', 'development', 'security'],
    focus: sourceContent.certifications['dop-c02'].focus,
    buildsOn: ['dva-c03', 'soa-c03'],
  },
  {
    id: 'aip-c01',
    name: sourceContent.certifications['aip-c01'].name,
    level: 'プロフェッショナル',
    skills: ['ai', 'development', 'data'],
    focus: sourceContent.certifications['aip-c01'].focus,
    buildsOn: ['aif-c01', 'dva-c03'],
  },
  {
    id: 'scs-c03',
    name: sourceContent.certifications['scs-c03'].name,
    level: '専門',
    skills: ['security', 'architecture', 'operations'],
    focus: sourceContent.certifications['scs-c03'].focus,
    buildsOn: ['saa-c03'],
  },
  {
    id: 'ans-c01',
    name: sourceContent.certifications['ans-c01'].name,
    level: '専門',
    skills: ['networking', 'operations'],
    focus: sourceContent.certifications['ans-c01'].focus,
    retireOn: '2026-12-31',
  },
  {
    id: 'ai-business-strategist',
    name: sourceContent.certifications['ai-business-strategist'].name,
    level: 'ビジネス',
    skills: ['ai', 'fundamentals'],
    focus: sourceContent.certifications['ai-business-strategist'].focus,
    beta: true,
  },
];

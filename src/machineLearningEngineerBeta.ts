import type { Certification } from './certificationTypes';
import sourceContent from './content/ja.json' with { type: 'json' };

const mock = 'courses/mla-c02/mock-2026-11.json';

export const machineLearningEngineerBeta: Certification = {
  id: 'mla-c02',
  name: sourceContent.certifications['mla-c02'].name,
  level: 'アソシエイト',
  skills: ['ai', 'data', 'operations'],
  focus: sourceContent.certifications['mla-c02'].focus,
  beta: true,
  course: {
    practice: [{ path: mock, label: 'saaFull' }],
    mock,
    archives: [
      'courses/mla-c02/archive-2026-12-26-depth.json',
      'courses/mla-c02/archive-2026-12-26-full.json',
    ],
    examStorageId: 'mla-c02',
    studyLocale: 'en',
    exam: {
      minutes: 170,
      distribution: {
        'Data Preparation for ML and AI': 24,
        'ML Model and Foundation Model (FM) Development': 21,
        'Deployment and Orchestration of ML and AI Workflows': 20,
        'Operating, Monitoring, and Securing ML and AI Solutions': 20,
      },
    },
    fixedExamFromBlueprint: true,
    reviewedMock: true,
  },
};

-- Generated from public/fundamentals/delivery/trustedCatalog.json. Do not edit manually.
-- The hash is Node canonical JSON SHA-256, stored as decode(hex, 'hex').
begin;

insert into public.published_fundamentals_catalogs (
  unit_id, content_version, content_hash, plan, final_questions
) values
  ('fundamentals.testing-quality', 'ccb8179f3180bd4e9ad3882def4de0521ead207bc5056fa0c7fd2cd8fc12ebb7', decode('2fea542610395ab974382a03fee1d9696fab755f6635040b503e74b8d9014b2c', 'hex'),
    $kaq_plan_10_0$[
  {
    "id": "fundamentals.testing-quality:intro:orientation:1",
    "kind": "slide",
    "position": 1,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:intro:objectives:1",
    "kind": "slide",
    "position": 2,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:intro:objectives:2",
    "kind": "slide",
    "position": 3,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:test-levels:concept:1",
    "kind": "slide",
    "position": 4,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:test-levels:example:1",
    "kind": "slide",
    "position": 5,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:test-levels:example:2",
    "kind": "slide",
    "position": 6,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:test-levels:misconception:1",
    "kind": "slide",
    "position": 7,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:test-levels:takeaway:1",
    "kind": "slide",
    "position": 8,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:checkpoint:fundamentals.testing-quality.checkpoint.test-levels.v1",
    "kind": "checkpoint",
    "position": 9,
    "question": {
      "category": "fundamentals.testing-quality",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.testing-quality.checkpoint.test-levels.v1",
      "objectiveId": "test-levels",
      "questionId": "fundamentals.testing-quality.checkpoint.test-levels.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "test-levels",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS testing strategy",
        "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:test-design:concept:1",
    "kind": "slide",
    "position": 10,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:test-design:example:1",
    "kind": "slide",
    "position": 11,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:test-design:example:2",
    "kind": "slide",
    "position": 12,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:test-design:misconception:1",
    "kind": "slide",
    "position": 13,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:test-design:takeaway:1",
    "kind": "slide",
    "position": 14,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:checkpoint:fundamentals.testing-quality.checkpoint.test-design.v1",
    "kind": "checkpoint",
    "position": 15,
    "question": {
      "category": "fundamentals.testing-quality",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "A",
        "B"
      ],
      "explanationRef": "checkpoint:fundamentals.testing-quality.checkpoint.test-design.v1",
      "objectiveId": "test-design",
      "questionId": "fundamentals.testing-quality.checkpoint.test-design.v1",
      "requiredChoices": 2,
      "revision": 3,
      "sectionId": "test-design",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS continuous integration guidance",
        "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:quality-gates:concept:1",
    "kind": "slide",
    "position": 16,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:quality-gates:example:1",
    "kind": "slide",
    "position": 17,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:quality-gates:example:2",
    "kind": "slide",
    "position": 18,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:quality-gates:misconception:1",
    "kind": "slide",
    "position": 19,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:quality-gates:takeaway:1",
    "kind": "slide",
    "position": 20,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:checkpoint:fundamentals.testing-quality.checkpoint.quality-gates.v1",
    "kind": "checkpoint",
    "position": 21,
    "question": {
      "category": "fundamentals.testing-quality",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "A",
        "C"
      ],
      "explanationRef": "checkpoint:fundamentals.testing-quality.checkpoint.quality-gates.v1",
      "objectiveId": "quality-gates",
      "questionId": "fundamentals.testing-quality.checkpoint.quality-gates.v1",
      "requiredChoices": 2,
      "revision": 3,
      "sectionId": "quality-gates",
      "selectionPolarity": "correct",
      "source": {
        "label": "Test reports in AWS CodeBuild",
        "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:failure-regression:concept:1",
    "kind": "slide",
    "position": 22,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:failure-regression:example:1",
    "kind": "slide",
    "position": 23,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:failure-regression:example:2",
    "kind": "slide",
    "position": 24,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:failure-regression:misconception:1",
    "kind": "slide",
    "position": 25,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:section:failure-regression:takeaway:1",
    "kind": "slide",
    "position": 26,
    "required": true
  },
  {
    "id": "fundamentals.testing-quality:checkpoint:fundamentals.testing-quality.checkpoint.failure-regression.v1",
    "kind": "checkpoint",
    "position": 27,
    "question": {
      "category": "fundamentals.testing-quality",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "B"
      ],
      "explanationRef": "checkpoint:fundamentals.testing-quality.checkpoint.failure-regression.v1",
      "objectiveId": "failure-regression",
      "questionId": "fundamentals.testing-quality.checkpoint.failure-regression.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "failure-regression",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS continuous integration guidance",
        "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  }
]$kaq_plan_10_0$::jsonb,
    $kaq_final_10_0$[
  {
    "category": "テスト品質",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-testing-001",
    "objectiveId": "test-levels",
    "questionId": "fund-testing-001",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "test-levels",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS testing strategy",
      "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 0
  },
  {
    "category": "テスト品質",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-testing-002",
    "objectiveId": "test-levels",
    "questionId": "fund-testing-002",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "test-levels",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS testing strategy",
      "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 1
  },
  {
    "category": "テスト品質",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "correctChoiceIds": [
      "A",
      "D"
    ],
    "explanationRef": "final:fund-testing-003",
    "objectiveId": "test-levels",
    "questionId": "fund-testing-003",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "test-levels",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS testing strategy",
      "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 2
  },
  {
    "category": "テスト品質",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "correctChoiceIds": [
      "C",
      "D"
    ],
    "explanationRef": "final:fund-testing-004",
    "objectiveId": "test-design",
    "questionId": "fund-testing-004",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "test-design",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS continuous integration guidance",
      "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 3
  },
  {
    "category": "テスト品質",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-testing-005",
    "objectiveId": "test-design",
    "questionId": "fund-testing-005",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "test-design",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS continuous integration guidance",
      "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 4
  },
  {
    "category": "テスト品質",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "correctChoiceIds": [
      "A",
      "E"
    ],
    "explanationRef": "final:fund-testing-006",
    "objectiveId": "test-design",
    "questionId": "fund-testing-006",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "test-design",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS continuous integration guidance",
      "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 5
  },
  {
    "category": "テスト品質",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-testing-007",
    "objectiveId": "quality-gates",
    "questionId": "fund-testing-007",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "quality-gates",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Test reports in AWS CodeBuild",
      "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 6
  },
  {
    "category": "テスト品質",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "correctChoiceIds": [
      "B",
      "D"
    ],
    "explanationRef": "final:fund-testing-008",
    "objectiveId": "quality-gates",
    "questionId": "fund-testing-008",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "quality-gates",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Test reports in AWS CodeBuild",
      "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 7
  },
  {
    "category": "テスト品質",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "correctChoiceIds": [
      "A",
      "B"
    ],
    "explanationRef": "final:fund-testing-009",
    "objectiveId": "quality-gates",
    "questionId": "fund-testing-009",
    "requiredChoices": 2,
    "revision": 4,
    "sectionId": "quality-gates",
    "selectionPolarity": "correct",
    "source": {
      "label": "Test reports in AWS CodeBuild",
      "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 8
  },
  {
    "category": "テスト品質",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "C"
    ],
    "explanationRef": "final:fund-testing-010",
    "objectiveId": "failure-regression",
    "questionId": "fund-testing-010",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "failure-regression",
    "selectionPolarity": "correct",
    "source": {
      "label": "Test reports in AWS CodeBuild",
      "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 9
  },
  {
    "category": "テスト品質",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correctChoiceIds": [
      "D"
    ],
    "explanationRef": "final:fund-testing-011",
    "objectiveId": "failure-regression",
    "questionId": "fund-testing-011",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "failure-regression",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS continuous integration guidance",
      "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 10
  },
  {
    "category": "テスト品質",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "correctChoiceIds": [
      "B",
      "C"
    ],
    "explanationRef": "final:fund-testing-012",
    "objectiveId": "failure-regression",
    "questionId": "fund-testing-012",
    "requiredChoices": 2,
    "revision": 4,
    "sectionId": "failure-regression",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Running parallel tests in AWS CodeBuild",
      "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 11
  }
]$kaq_final_10_0$::jsonb)
;

commit;

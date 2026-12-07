-- Generated from public/fundamentals/delivery/trustedCatalog.json. Do not edit manually.
-- The hash is Node canonical JSON SHA-256, stored as decode(hex, 'hex').
begin;

insert into public.published_fundamentals_catalogs (
  unit_id, content_version, content_hash, plan, final_questions
) values
  ('fundamentals.release-rollback', '1a656870fd99c816f897335d60d51e2854381710405e8648851e821066b32449', decode('95cc2c42d7e40fa2a5dad3eb09ebd5a133e423e4afe09657af76a48f984556fd', 'hex'),
    $kaq_plan_11_0$[
  {
    "id": "fundamentals.release-rollback:intro:orientation:1",
    "kind": "slide",
    "position": 1,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:intro:objectives:1",
    "kind": "slide",
    "position": 2,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:intro:objectives:2",
    "kind": "slide",
    "position": 3,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:deployment-strategies:concept:1",
    "kind": "slide",
    "position": 4,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:deployment-strategies:example:1",
    "kind": "slide",
    "position": 5,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:deployment-strategies:example:2",
    "kind": "slide",
    "position": 6,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:deployment-strategies:misconception:1",
    "kind": "slide",
    "position": 7,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:deployment-strategies:takeaway:1",
    "kind": "slide",
    "position": 8,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:checkpoint:fundamentals.release-rollback.checkpoint.deployment-strategies.v1",
    "kind": "checkpoint",
    "position": 9,
    "question": {
      "category": "fundamentals.release-rollback",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "C"
      ],
      "explanationRef": "checkpoint:fundamentals.release-rollback.checkpoint.deployment-strategies.v1",
      "objectiveId": "release-1",
      "questionId": "fundamentals.release-rollback.checkpoint.deployment-strategies.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "deployment-strategies",
      "selectionPolarity": "correct",
      "source": {
        "label": "Amazon ECS のデプロイコントローラーと戦略",
        "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:observation-abort:concept:1",
    "kind": "slide",
    "position": 10,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:observation-abort:example:1",
    "kind": "slide",
    "position": 11,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:observation-abort:example:2",
    "kind": "slide",
    "position": 12,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:observation-abort:misconception:1",
    "kind": "slide",
    "position": 13,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:observation-abort:takeaway:1",
    "kind": "slide",
    "position": 14,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:checkpoint:fundamentals.release-rollback.checkpoint.observation-abort.v1",
    "kind": "checkpoint",
    "position": 15,
    "question": {
      "category": "fundamentals.release-rollback",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "D"
      ],
      "explanationRef": "checkpoint:fundamentals.release-rollback.checkpoint.observation-abort.v1",
      "objectiveId": "release-2",
      "questionId": "fundamentals.release-rollback.checkpoint.observation-abort.v1",
      "requiredChoices": 1,
      "revision": 4,
      "sectionId": "observation-abort",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS CodeDeploy のアラームとロールバックの設定",
        "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:rollback-recovery:concept:1",
    "kind": "slide",
    "position": 16,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:rollback-recovery:example:1",
    "kind": "slide",
    "position": 17,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:rollback-recovery:example:2",
    "kind": "slide",
    "position": 18,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:rollback-recovery:misconception:1",
    "kind": "slide",
    "position": 19,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:rollback-recovery:takeaway:1",
    "kind": "slide",
    "position": 20,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:checkpoint:fundamentals.release-rollback.checkpoint.rollback-recovery.v1",
    "kind": "checkpoint",
    "position": 21,
    "question": {
      "category": "fundamentals.release-rollback",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.release-rollback.checkpoint.rollback-recovery.v1",
      "objectiveId": "release-3",
      "questionId": "fundamentals.release-rollback.checkpoint.rollback-recovery.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "rollback-recovery",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS CodeDeploy のロールバックと再デプロイ",
        "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:database-recovery:concept:1",
    "kind": "slide",
    "position": 22,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:database-recovery:example:1",
    "kind": "slide",
    "position": 23,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:database-recovery:example:2",
    "kind": "slide",
    "position": 24,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:database-recovery:misconception:1",
    "kind": "slide",
    "position": 25,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:section:database-recovery:takeaway:1",
    "kind": "slide",
    "position": 26,
    "required": true
  },
  {
    "id": "fundamentals.release-rollback:checkpoint:fundamentals.release-rollback.checkpoint.database-recovery.v1",
    "kind": "checkpoint",
    "position": 27,
    "question": {
      "category": "fundamentals.release-rollback",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "C",
        "D"
      ],
      "explanationRef": "checkpoint:fundamentals.release-rollback.checkpoint.database-recovery.v1",
      "objectiveId": "release-4",
      "questionId": "fundamentals.release-rollback.checkpoint.database-recovery.v1",
      "requiredChoices": 2,
      "revision": 2,
      "sectionId": "database-recovery",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS 規範ガイダンスのデータベーススキーマ変更",
        "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  }
]$kaq_plan_11_0$::jsonb,
    $kaq_final_11_0$[
  {
    "category": "デプロイ復旧",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-release-001",
    "objectiveId": "release-1",
    "questionId": "fund-release-001",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "deployment-strategies",
    "selectionPolarity": "correct",
    "source": {
      "label": "Amazon ECS のデプロイコントローラーと戦略",
      "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
    },
    "sourceVersion": "2026-11",
    "position": 0
  },
  {
    "category": "デプロイ復旧",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "C"
    ],
    "explanationRef": "final:fund-release-002",
    "objectiveId": "release-1",
    "questionId": "fund-release-002",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "deployment-strategies",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Amazon ECS のデプロイコントローラーと戦略",
      "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
    },
    "sourceVersion": "2026-11",
    "position": 1
  },
  {
    "category": "デプロイ復旧",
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
    "explanationRef": "final:fund-release-003",
    "objectiveId": "release-1",
    "questionId": "fund-release-003",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "deployment-strategies",
    "selectionPolarity": "correct",
    "source": {
      "label": "Amazon ECS のデプロイコントローラーと戦略",
      "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
    },
    "sourceVersion": "2026-11",
    "position": 2
  },
  {
    "category": "デプロイ復旧",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A",
      "C"
    ],
    "explanationRef": "final:fund-release-004",
    "objectiveId": "release-2",
    "questionId": "fund-release-004",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "observation-abort",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS CodeDeploy のアラームとロールバックの設定",
      "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
    },
    "sourceVersion": "2026-11",
    "position": 3
  },
  {
    "category": "デプロイ復旧",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B",
      "C"
    ],
    "explanationRef": "final:fund-release-005",
    "objectiveId": "release-2",
    "questionId": "fund-release-005",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "observation-abort",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS CodeDeploy のアラームとロールバックの設定",
      "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
    },
    "sourceVersion": "2026-11",
    "position": 4
  },
  {
    "category": "デプロイ復旧",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "correctChoiceIds": [
      "B",
      "E"
    ],
    "explanationRef": "final:fund-release-006",
    "objectiveId": "release-2",
    "questionId": "fund-release-006",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "observation-abort",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS CodeDeploy のアラームとロールバックの設定",
      "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
    },
    "sourceVersion": "2026-11",
    "position": 5
  },
  {
    "category": "デプロイ復旧",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-release-007",
    "objectiveId": "release-3",
    "questionId": "fund-release-007",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "rollback-recovery",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS CodeDeploy のロールバックと再デプロイ",
      "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
    },
    "sourceVersion": "2026-11",
    "position": 6
  },
  {
    "category": "デプロイ復旧",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "C"
    ],
    "explanationRef": "final:fund-release-008",
    "objectiveId": "release-3",
    "questionId": "fund-release-008",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "rollback-recovery",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS CodeDeploy のロールバックと再デプロイ",
      "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
    },
    "sourceVersion": "2026-11",
    "position": 7
  },
  {
    "category": "デプロイ復旧",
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
    "explanationRef": "final:fund-release-009",
    "objectiveId": "release-3",
    "questionId": "fund-release-009",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "rollback-recovery",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS CodeDeploy のロールバックと再デプロイ",
      "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
    },
    "sourceVersion": "2026-11",
    "position": 8
  },
  {
    "category": "デプロイ復旧",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-release-010",
    "objectiveId": "release-4",
    "questionId": "fund-release-010",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "database-recovery",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS 規範ガイダンスのデータベーススキーマ変更",
      "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
    },
    "sourceVersion": "2026-11",
    "position": 9
  },
  {
    "category": "デプロイ復旧",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-release-011",
    "objectiveId": "release-4",
    "questionId": "fund-release-011",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "database-recovery",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Amazon RDSのスナップショットからの復元",
      "url": "https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html"
    },
    "sourceVersion": "2026-11",
    "position": 10
  },
  {
    "category": "デプロイ復旧",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "correctChoiceIds": [
      "B",
      "E"
    ],
    "explanationRef": "final:fund-release-012",
    "objectiveId": "release-4",
    "questionId": "fund-release-012",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "database-recovery",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS 規範ガイダンスのデータベーススキーマ変更",
      "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
    },
    "sourceVersion": "2026-11",
    "position": 11
  }
]$kaq_final_11_0$::jsonb)
;

commit;

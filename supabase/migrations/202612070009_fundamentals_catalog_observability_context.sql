-- Generated from public/fundamentals/delivery/trustedCatalog.json. Do not edit manually.
-- The hash is Node canonical JSON SHA-256, stored as decode(hex, 'hex').
begin;

insert into public.published_fundamentals_catalogs (
  unit_id, content_version, content_hash, plan, final_questions
) values
  ('fundamentals.observability', 'bacd384d9a9a501713118242281c9cd3eb850a37d9a03938983a68adcce1299d', decode('faf7034cc98e2ca4b531363f52f502dd9bdec9a080c2f96e443d4b309d85b1b2', 'hex'),
    $kaq_plan_12_0$[
  {
    "id": "fundamentals.observability:intro:orientation:1",
    "kind": "slide",
    "position": 1,
    "required": true
  },
  {
    "id": "fundamentals.observability:intro:objectives:1",
    "kind": "slide",
    "position": 2,
    "required": true
  },
  {
    "id": "fundamentals.observability:intro:objectives:2",
    "kind": "slide",
    "position": 3,
    "required": true
  },
  {
    "id": "fundamentals.observability:section:signals:concept:1",
    "kind": "slide",
    "position": 4,
    "required": true
  },
  {
    "id": "fundamentals.observability:section:signals:example:1",
    "kind": "slide",
    "position": 5,
    "required": true
  },
  {
    "id": "fundamentals.observability:section:signals:example:2",
    "kind": "slide",
    "position": 6,
    "required": true
  },
  {
    "id": "fundamentals.observability:section:signals:misconception:1",
    "kind": "slide",
    "position": 7,
    "required": true
  },
  {
    "id": "fundamentals.observability:section:signals:takeaway:1",
    "kind": "slide",
    "position": 8,
    "required": true
  },
  {
    "id": "fundamentals.observability:checkpoint:fundamentals.observability.checkpoint.signals.v1",
    "kind": "checkpoint",
    "position": 9,
    "question": {
      "category": "fundamentals.observability",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "B"
      ],
      "explanationRef": "checkpoint:fundamentals.observability.checkpoint.signals.v1",
      "objectiveId": "signals",
      "questionId": "fundamentals.observability.checkpoint.signals.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "signals",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS Well-Architected Framework: 基本的な可観測性",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.observability:section:golden-signals:concept:1",
    "kind": "slide",
    "position": 10,
    "required": true
  },
  {
    "id": "fundamentals.observability:section:golden-signals:example:1",
    "kind": "slide",
    "position": 11,
    "required": true
  },
  {
    "id": "fundamentals.observability:section:golden-signals:example:2",
    "kind": "slide",
    "position": 12,
    "required": true
  },
  {
    "id": "fundamentals.observability:section:golden-signals:misconception:1",
    "kind": "slide",
    "position": 13,
    "required": true
  },
  {
    "id": "fundamentals.observability:section:golden-signals:takeaway:1",
    "kind": "slide",
    "position": 14,
    "required": true
  },
  {
    "id": "fundamentals.observability:checkpoint:fundamentals.observability.checkpoint.golden-signals.v1",
    "kind": "checkpoint",
    "position": 15,
    "question": {
      "category": "fundamentals.observability",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "D",
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.observability.checkpoint.golden-signals.v1",
      "objectiveId": "golden-signals",
      "questionId": "fundamentals.observability.checkpoint.golden-signals.v1",
      "requiredChoices": 2,
      "revision": 3,
      "sectionId": "golden-signals",
      "selectionPolarity": "correct",
      "source": {
        "label": "Amazon CloudWatch: 統計の定義",
        "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.observability:section:objectives:concept:1",
    "kind": "slide",
    "position": 16,
    "required": true
  },
  {
    "id": "fundamentals.observability:section:objectives:concept:2",
    "kind": "slide",
    "position": 17,
    "required": true
  },
  {
    "id": "fundamentals.observability:section:objectives:example:1",
    "kind": "slide",
    "position": 18,
    "required": true
  },
  {
    "id": "fundamentals.observability:section:objectives:example:2",
    "kind": "slide",
    "position": 19,
    "required": true
  },
  {
    "id": "fundamentals.observability:section:objectives:misconception:1",
    "kind": "slide",
    "position": 20,
    "required": true
  },
  {
    "id": "fundamentals.observability:section:objectives:takeaway:1",
    "kind": "slide",
    "position": 21,
    "required": true
  },
  {
    "id": "fundamentals.observability:checkpoint:fundamentals.observability.checkpoint.objectives.v1",
    "kind": "checkpoint",
    "position": 22,
    "question": {
      "category": "fundamentals.observability",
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
      "explanationRef": "checkpoint:fundamentals.observability.checkpoint.objectives.v1",
      "objectiveId": "objectives",
      "questionId": "fundamentals.observability.checkpoint.objectives.v1",
      "requiredChoices": 2,
      "revision": 3,
      "sectionId": "objectives",
      "selectionPolarity": "correct",
      "source": {
        "label": "Amazon CloudWatch: サービスレベル目標（SLO）",
        "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.observability:section:improvement:concept:1",
    "kind": "slide",
    "position": 23,
    "required": true
  },
  {
    "id": "fundamentals.observability:section:improvement:example:1",
    "kind": "slide",
    "position": 24,
    "required": true
  },
  {
    "id": "fundamentals.observability:section:improvement:example:2",
    "kind": "slide",
    "position": 25,
    "required": true
  },
  {
    "id": "fundamentals.observability:section:improvement:misconception:1",
    "kind": "slide",
    "position": 26,
    "required": true
  },
  {
    "id": "fundamentals.observability:section:improvement:takeaway:1",
    "kind": "slide",
    "position": 27,
    "required": true
  },
  {
    "id": "fundamentals.observability:checkpoint:fundamentals.observability.checkpoint.improvement.v1",
    "kind": "checkpoint",
    "position": 28,
    "question": {
      "category": "fundamentals.observability",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "C"
      ],
      "explanationRef": "checkpoint:fundamentals.observability.checkpoint.improvement.v1",
      "objectiveId": "improvement",
      "questionId": "fundamentals.observability.checkpoint.improvement.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "improvement",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS X-Ray: トレース",
        "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  }
]$kaq_plan_12_0$::jsonb,
    $kaq_final_12_0$[
  {
    "category": "監視と改善",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-observe-101",
    "objectiveId": "signals",
    "questionId": "fund-observe-101",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "signals",
    "selectionPolarity": "correct",
    "source": {
      "label": "Amazon CloudWatch メトリクスの使用",
      "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 0
  },
  {
    "category": "監視と改善",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-observe-102",
    "objectiveId": "signals",
    "questionId": "fund-observe-102",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "signals",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS Well-Architected Framework: 基本的な可観測性",
      "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 1
  },
  {
    "category": "監視と改善",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "C"
    ],
    "explanationRef": "final:fund-observe-103",
    "objectiveId": "signals",
    "questionId": "fund-observe-103",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "signals",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS Well-Architected Framework: 基本的な可観測性",
      "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 2
  },
  {
    "category": "監視と改善",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correctChoiceIds": [
      "D"
    ],
    "explanationRef": "final:fund-observe-104",
    "objectiveId": "golden-signals",
    "questionId": "fund-observe-104",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "golden-signals",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Amazon CloudWatch: 統計の定義",
      "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 3
  },
  {
    "category": "監視と改善",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-observe-105",
    "objectiveId": "golden-signals",
    "questionId": "fund-observe-105",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "golden-signals",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Amazon CloudWatch: 統計の定義",
      "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 4
  },
  {
    "category": "監視と改善",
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
    "explanationRef": "final:fund-observe-106",
    "objectiveId": "golden-signals",
    "questionId": "fund-observe-106",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "golden-signals",
    "selectionPolarity": "correct",
    "source": {
      "label": "Amazon CloudWatch: 統計の定義",
      "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 5
  },
  {
    "category": "監視と改善",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A",
      "B"
    ],
    "explanationRef": "final:fund-observe-107",
    "objectiveId": "objectives",
    "questionId": "fund-observe-107",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "objectives",
    "selectionPolarity": "correct",
    "source": {
      "label": "Amazon CloudWatch: サービスレベル目標（SLO）",
      "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 6
  },
  {
    "category": "監視と改善",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-observe-108",
    "objectiveId": "objectives",
    "questionId": "fund-observe-108",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "objectives",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Amazon CloudWatch: サービスレベル目標（SLO）",
      "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 7
  },
  {
    "category": "監視と改善",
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
    "explanationRef": "final:fund-observe-109",
    "objectiveId": "objectives",
    "questionId": "fund-observe-109",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "objectives",
    "selectionPolarity": "correct",
    "source": {
      "label": "Amazon CloudWatch サービスレベル目標",
      "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 8
  },
  {
    "category": "監視と改善",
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
    "explanationRef": "final:fund-observe-110",
    "objectiveId": "improvement",
    "questionId": "fund-observe-110",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "improvement",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS X-Ray: トレース",
      "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 9
  },
  {
    "category": "監視と改善",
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
    "explanationRef": "final:fund-observe-111",
    "objectiveId": "improvement",
    "questionId": "fund-observe-111",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "improvement",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Amazon RDS Proxy metrics",
      "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 10
  },
  {
    "category": "監視と改善",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D",
      "E"
    ],
    "correctChoiceIds": [
      "C",
      "E"
    ],
    "explanationRef": "final:fund-observe-112",
    "objectiveId": "improvement",
    "questionId": "fund-observe-112",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "improvement",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS X-Ray: トレース",
      "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 11
  }
]$kaq_final_12_0$::jsonb)
;

commit;

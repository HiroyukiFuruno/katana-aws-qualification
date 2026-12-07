-- Generated from public/fundamentals/delivery/trustedCatalog.json. Do not edit manually.
-- The hash is Node canonical JSON SHA-256, stored as decode(hex, 'hex').
begin;

insert into public.published_fundamentals_catalogs (
  unit_id, content_version, content_hash, plan, final_questions
) values
  ('fundamentals.cloud-concepts', 'ba53a41cd6242baac646039da0c8006488573f1095a64cfb68f5f7acfcb04f00', decode('d5c50f1933a147700520d70543f831a339e590c8cd85aa91c3a259a50bcd9699', 'hex'),
    $kaq_plan_1_0$[
  {
    "id": "fundamentals.cloud-concepts:intro:orientation:1",
    "kind": "slide",
    "position": 1,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:intro:objectives:1",
    "kind": "slide",
    "position": 2,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:intro:objectives:2",
    "kind": "slide",
    "position": 3,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:on-demand:concept:1",
    "kind": "slide",
    "position": 4,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:on-demand:example:1",
    "kind": "slide",
    "position": 5,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:on-demand:example:2",
    "kind": "slide",
    "position": 6,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:on-demand:misconception:1",
    "kind": "slide",
    "position": 7,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:on-demand:takeaway:1",
    "kind": "slide",
    "position": 8,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:checkpoint:fundamentals.cloud-concepts.checkpoint.on-demand.v1",
    "kind": "checkpoint",
    "position": 9,
    "question": {
      "category": "fundamentals.cloud-concepts",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.cloud-concepts.checkpoint.on-demand.v1",
      "objectiveId": "cloud-1",
      "questionId": "fundamentals.cloud-concepts.checkpoint.on-demand.v1",
      "requiredChoices": 1,
      "revision": 3,
      "sectionId": "on-demand",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS: Six advantages of cloud computing",
        "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:shared-responsibility:concept:1",
    "kind": "slide",
    "position": 10,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:shared-responsibility:example:1",
    "kind": "slide",
    "position": 11,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:shared-responsibility:example:2",
    "kind": "slide",
    "position": 12,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:shared-responsibility:misconception:1",
    "kind": "slide",
    "position": 13,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:shared-responsibility:takeaway:1",
    "kind": "slide",
    "position": 14,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:checkpoint:fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1",
    "kind": "checkpoint",
    "position": 15,
    "question": {
      "category": "fundamentals.cloud-concepts",
      "choiceIds": [
        "B",
        "A",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "B"
      ],
      "explanationRef": "checkpoint:fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1",
      "objectiveId": "cloud-2",
      "questionId": "fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1",
      "requiredChoices": 1,
      "revision": 3,
      "sectionId": "shared-responsibility",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS: Shared Responsibility Model",
        "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:regions-az:concept:1",
    "kind": "slide",
    "position": 16,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:regions-az:example:1",
    "kind": "slide",
    "position": 17,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:regions-az:example:2",
    "kind": "slide",
    "position": 18,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:regions-az:misconception:1",
    "kind": "slide",
    "position": 19,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:regions-az:takeaway:1",
    "kind": "slide",
    "position": 20,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:checkpoint:fundamentals.cloud-concepts.checkpoint.regions-az.v1",
    "kind": "checkpoint",
    "position": 21,
    "question": {
      "category": "fundamentals.cloud-concepts",
      "choiceIds": [
        "C",
        "A",
        "B",
        "D"
      ],
      "correctChoiceIds": [
        "C"
      ],
      "explanationRef": "checkpoint:fundamentals.cloud-concepts.checkpoint.regions-az.v1",
      "objectiveId": "cloud-3",
      "questionId": "fundamentals.cloud-concepts.checkpoint.regions-az.v1",
      "requiredChoices": 1,
      "revision": 3,
      "sectionId": "regions-az",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS: Regions and Availability Zones",
        "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:tradeoffs:concept:1",
    "kind": "slide",
    "position": 22,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:tradeoffs:example:1",
    "kind": "slide",
    "position": 23,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:tradeoffs:example:2",
    "kind": "slide",
    "position": 24,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:tradeoffs:misconception:1",
    "kind": "slide",
    "position": 25,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:section:tradeoffs:takeaway:1",
    "kind": "slide",
    "position": 26,
    "required": true
  },
  {
    "id": "fundamentals.cloud-concepts:checkpoint:fundamentals.cloud-concepts.checkpoint.tradeoffs.v1",
    "kind": "checkpoint",
    "position": 27,
    "question": {
      "category": "fundamentals.cloud-concepts",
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
      "explanationRef": "checkpoint:fundamentals.cloud-concepts.checkpoint.tradeoffs.v1",
      "objectiveId": "cloud-4",
      "questionId": "fundamentals.cloud-concepts.checkpoint.tradeoffs.v1",
      "requiredChoices": 2,
      "revision": 3,
      "sectionId": "tradeoffs",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS: Regions and Availability Zones",
        "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  }
]$kaq_plan_1_0$::jsonb,
    $kaq_final_1_0$[
  {
    "category": "クラウド概念",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-cloud-101",
    "objectiveId": "cloud-1",
    "questionId": "fund-cloud-101",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "on-demand",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS: Six advantages of cloud computing",
      "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 0
  },
  {
    "category": "クラウド概念",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-cloud-102",
    "objectiveId": "cloud-1",
    "questionId": "fund-cloud-102",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "on-demand",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS: Six advantages of cloud computing",
      "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 1
  },
  {
    "category": "クラウド概念",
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
    "explanationRef": "final:fund-cloud-103",
    "objectiveId": "cloud-1",
    "questionId": "fund-cloud-103",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "on-demand",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS: Six advantages of cloud computing",
      "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 2
  },
  {
    "category": "クラウド概念",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-cloud-001",
    "objectiveId": "cloud-2",
    "questionId": "fund-cloud-001",
    "requiredChoices": 1,
    "revision": 4,
    "sectionId": "shared-responsibility",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS: Shared Responsibility Model",
      "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 3
  },
  {
    "category": "クラウド概念",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "C"
    ],
    "explanationRef": "final:fund-cloud-105",
    "objectiveId": "cloud-2",
    "questionId": "fund-cloud-105",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "shared-responsibility",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS: Shared Responsibility Model",
      "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 4
  },
  {
    "category": "クラウド概念",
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
    "explanationRef": "final:fund-cloud-106",
    "objectiveId": "cloud-2",
    "questionId": "fund-cloud-106",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "shared-responsibility",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS: Shared Responsibility Model",
      "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 5
  },
  {
    "category": "クラウド概念",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-cloud-002",
    "objectiveId": "cloud-3",
    "questionId": "fund-cloud-002",
    "requiredChoices": 1,
    "revision": 4,
    "sectionId": "regions-az",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS: Regions and Availability Zones",
      "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 6
  },
  {
    "category": "クラウド概念",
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
    "explanationRef": "final:fund-cloud-108",
    "objectiveId": "cloud-3",
    "questionId": "fund-cloud-108",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "regions-az",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS: Regions and Availability Zones",
      "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 7
  },
  {
    "category": "クラウド概念",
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
    "explanationRef": "final:fund-cloud-109",
    "objectiveId": "cloud-3",
    "questionId": "fund-cloud-109",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "regions-az",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS: Regions and Availability Zones",
      "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 8
  },
  {
    "category": "クラウド概念",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-cloud-110",
    "objectiveId": "cloud-4",
    "questionId": "fund-cloud-110",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "tradeoffs",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS: Reliability Pillar",
      "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 9
  },
  {
    "category": "クラウド概念",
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
    "explanationRef": "final:fund-cloud-111",
    "objectiveId": "cloud-4",
    "questionId": "fund-cloud-111",
    "requiredChoices": 2,
    "revision": 4,
    "sectionId": "tradeoffs",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS: Regions and Availability Zones",
      "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 10
  },
  {
    "category": "クラウド概念",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correctChoiceIds": [
      "B",
      "C"
    ],
    "explanationRef": "final:fund-cloud-112",
    "objectiveId": "cloud-4",
    "questionId": "fund-cloud-112",
    "requiredChoices": 2,
    "revision": 4,
    "sectionId": "tradeoffs",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS: Reliability Pillar",
      "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 11
  }
]$kaq_final_1_0$::jsonb)
;

commit;

-- Generated from public/fundamentals/delivery/trustedCatalog.json. Do not edit manually.
-- The hash is Node canonical JSON SHA-256, stored as decode(hex, 'hex').
begin;

insert into public.published_fundamentals_catalogs (
  unit_id, content_version, content_hash, plan, final_questions
) values
  ('fundamentals.cloud-concepts', '42c78f76617e83c5c87504d02e196e5e4b59a0fa88d7cc22609d3015e15ce817', decode('6e2cdf20d98f777e390892150a1545d1d4f77e1d00980536312cc3dd40aac8fe', 'hex'),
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
      "revision": 2,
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
      "revision": 2,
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
      "revision": 2,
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
      "revision": 2,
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
    "revision": 2,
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
    "revision": 2,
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
    "revision": 3,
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
    "revision": 2,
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
    "revision": 3,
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
    "revision": 2,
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
    "revision": 3,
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
    "revision": 3,
    "sectionId": "tradeoffs",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS: Reliability Pillar",
      "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 11
  }
]$kaq_final_1_0$::jsonb),
  ('fundamentals.core-services', 'd870263a219cad42322ac04fb16303dbaf6ba573733ba6760f0563e62d46121b', decode('be0ede121b03a7fde3f50f11d0b95da589df3a80ea2bc6ba9b43a13fd9047dd0', 'hex'),
    $kaq_plan_2_0$[
  {
    "id": "fundamentals.core-services:intro:orientation:1",
    "kind": "slide",
    "position": 1,
    "required": true
  },
  {
    "id": "fundamentals.core-services:intro:objectives:1",
    "kind": "slide",
    "position": 2,
    "required": true
  },
  {
    "id": "fundamentals.core-services:intro:objectives:2",
    "kind": "slide",
    "position": 3,
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:compute:concept:1",
    "kind": "slide",
    "position": 4,
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:compute:example:1",
    "kind": "slide",
    "position": 5,
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:compute:example:2",
    "kind": "slide",
    "position": 6,
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:compute:misconception:1",
    "kind": "slide",
    "position": 7,
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:compute:takeaway:1",
    "kind": "slide",
    "position": 8,
    "required": true
  },
  {
    "id": "fundamentals.core-services:checkpoint:fundamentals.core-services.checkpoint.compute.v1",
    "kind": "checkpoint",
    "position": 9,
    "question": {
      "category": "fundamentals.core-services",
      "choiceIds": [
        "D",
        "A",
        "B",
        "C"
      ],
      "correctChoiceIds": [
        "D"
      ],
      "explanationRef": "checkpoint:fundamentals.core-services.checkpoint.compute.v1",
      "objectiveId": "compute",
      "questionId": "fundamentals.core-services.checkpoint.compute.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "compute",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS Lambda with Amazon S3",
        "url": "https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:storage:concept:1",
    "kind": "slide",
    "position": 10,
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:storage:example:1",
    "kind": "slide",
    "position": 11,
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:storage:example:2",
    "kind": "slide",
    "position": 12,
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:storage:misconception:1",
    "kind": "slide",
    "position": 13,
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:storage:takeaway:1",
    "kind": "slide",
    "position": 14,
    "required": true
  },
  {
    "id": "fundamentals.core-services:checkpoint:fundamentals.core-services.checkpoint.storage.v1",
    "kind": "checkpoint",
    "position": 15,
    "question": {
      "category": "fundamentals.core-services",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.core-services.checkpoint.storage.v1",
      "objectiveId": "storage",
      "questionId": "fundamentals.core-services.checkpoint.storage.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "storage",
      "selectionPolarity": "correct",
      "source": {
        "label": "Amazon S3 User Guide",
        "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:database:concept:1",
    "kind": "slide",
    "position": 16,
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:database:example:1",
    "kind": "slide",
    "position": 17,
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:database:example:2",
    "kind": "slide",
    "position": 18,
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:database:misconception:1",
    "kind": "slide",
    "position": 19,
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:database:takeaway:1",
    "kind": "slide",
    "position": 20,
    "required": true
  },
  {
    "id": "fundamentals.core-services:checkpoint:fundamentals.core-services.checkpoint.database.v1",
    "kind": "checkpoint",
    "position": 21,
    "question": {
      "category": "fundamentals.core-services",
      "choiceIds": [
        "B",
        "A",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "B"
      ],
      "explanationRef": "checkpoint:fundamentals.core-services.checkpoint.database.v1",
      "objectiveId": "database",
      "questionId": "fundamentals.core-services.checkpoint.database.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "database",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS database services overview",
        "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:composition:concept:1",
    "kind": "slide",
    "position": 22,
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:composition:example:1",
    "kind": "slide",
    "position": 23,
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:composition:example:2",
    "kind": "slide",
    "position": 24,
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:composition:misconception:1",
    "kind": "slide",
    "position": 25,
    "required": true
  },
  {
    "id": "fundamentals.core-services:section:composition:takeaway:1",
    "kind": "slide",
    "position": 26,
    "required": true
  },
  {
    "id": "fundamentals.core-services:checkpoint:fundamentals.core-services.checkpoint.composition.v1",
    "kind": "checkpoint",
    "position": 27,
    "question": {
      "category": "fundamentals.core-services",
      "choiceIds": [
        "B",
        "C",
        "A",
        "D"
      ],
      "correctChoiceIds": [
        "B",
        "C"
      ],
      "explanationRef": "checkpoint:fundamentals.core-services.checkpoint.composition.v1",
      "objectiveId": "composition",
      "questionId": "fundamentals.core-services.checkpoint.composition.v1",
      "requiredChoices": 2,
      "revision": 2,
      "sectionId": "composition",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS Well-Architected Framework",
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  }
]$kaq_plan_2_0$::jsonb,
    $kaq_final_2_0$[
  {
    "category": "fundamentals.core-services",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-services-001",
    "objectiveId": "compute",
    "questionId": "fund-services-001",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "compute",
    "selectionPolarity": "correct",
    "source": {
      "label": "Amazon EC2 User Guide",
      "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 0
  },
  {
    "category": "fundamentals.core-services",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-services-002",
    "objectiveId": "compute",
    "questionId": "fund-services-002",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "compute",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS Lambda with Amazon S3",
      "url": "https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 1
  },
  {
    "category": "fundamentals.core-services",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-services-101",
    "objectiveId": "compute",
    "questionId": "fund-services-101",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "compute",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS Lambda Developer Guide",
      "url": "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 2
  },
  {
    "category": "fundamentals.core-services",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-services-102",
    "objectiveId": "storage",
    "questionId": "fund-services-102",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "storage",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Amazon S3 User Guide",
      "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 3
  },
  {
    "category": "fundamentals.core-services",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-services-103",
    "objectiveId": "storage",
    "questionId": "fund-services-103",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "storage",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Amazon EBS User Guide",
      "url": "https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 4
  },
  {
    "category": "fundamentals.core-services",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "C"
    ],
    "explanationRef": "final:fund-services-104",
    "objectiveId": "storage",
    "questionId": "fund-services-104",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "storage",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS storage services overview",
      "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 5
  },
  {
    "category": "fundamentals.core-services",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correctChoiceIds": [
      "A",
      "D"
    ],
    "explanationRef": "final:fund-services-105",
    "objectiveId": "database",
    "questionId": "fund-services-105",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "database",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS database services overview",
      "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 6
  },
  {
    "category": "fundamentals.core-services",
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
    "explanationRef": "final:fund-services-106",
    "objectiveId": "database",
    "questionId": "fund-services-106",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "database",
    "selectionPolarity": "correct",
    "source": {
      "label": "Amazon RDS User Guide",
      "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 7
  },
  {
    "category": "fundamentals.core-services",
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
    "explanationRef": "final:fund-services-107",
    "objectiveId": "database",
    "questionId": "fund-services-107",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "database",
    "selectionPolarity": "correct",
    "source": {
      "label": "Amazon DynamoDB Developer Guide",
      "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 8
  },
  {
    "category": "fundamentals.core-services",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correctChoiceIds": [
      "B",
      "D"
    ],
    "explanationRef": "final:fund-services-108",
    "objectiveId": "composition",
    "questionId": "fund-services-108",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "composition",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS Well-Architected Framework",
      "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 9
  },
  {
    "category": "fundamentals.core-services",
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
    "explanationRef": "final:fund-services-109",
    "objectiveId": "composition",
    "questionId": "fund-services-109",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "composition",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS storage services overview",
      "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 10
  },
  {
    "category": "fundamentals.core-services",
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
    "explanationRef": "final:fund-services-110",
    "objectiveId": "composition",
    "questionId": "fund-services-110",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "composition",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS Well-Architected Framework",
      "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 11
  }
]$kaq_final_2_0$::jsonb),
  ('fundamentals.networking-basics', 'a54d93ddcc4a645aa864cdef44a829e1838c1d185d0d3bd091b930c19bccc94d', decode('b0d658541d8776e8238e598d3a7a1f940d740cc1be1fe0e7ce550fc9a4b67750', 'hex'),
    $kaq_plan_5_0$[
  {
    "id": "fundamentals.networking-basics:intro:orientation:1",
    "kind": "slide",
    "position": 1,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:intro:objectives:1",
    "kind": "slide",
    "position": 2,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:intro:objectives:2",
    "kind": "slide",
    "position": 3,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:ip-port:concept:1",
    "kind": "slide",
    "position": 4,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:ip-port:example:1",
    "kind": "slide",
    "position": 5,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:ip-port:example:2",
    "kind": "slide",
    "position": 6,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:ip-port:misconception:1",
    "kind": "slide",
    "position": 7,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:ip-port:takeaway:1",
    "kind": "slide",
    "position": 8,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:checkpoint:fundamentals.networking-basics.checkpoint.ip-port.v1",
    "kind": "checkpoint",
    "position": 9,
    "question": {
      "category": "fundamentals.networking-basics",
      "choiceIds": [
        "A",
        "B",
        "C"
      ],
      "correctChoiceIds": [
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.networking-basics.checkpoint.ip-port.v1",
      "objectiveId": "ip-port",
      "questionId": "fundamentals.networking-basics.checkpoint.ip-port.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "ip-port",
      "selectionPolarity": "correct",
      "source": {
        "label": "Amazon VPC security group rules",
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:transport:concept:1",
    "kind": "slide",
    "position": 10,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:transport:example:1",
    "kind": "slide",
    "position": 11,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:transport:example:2",
    "kind": "slide",
    "position": 12,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:transport:misconception:1",
    "kind": "slide",
    "position": 13,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:transport:takeaway:1",
    "kind": "slide",
    "position": 14,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:checkpoint:fundamentals.networking-basics.checkpoint.transport.v1",
    "kind": "checkpoint",
    "position": 15,
    "question": {
      "category": "fundamentals.networking-basics",
      "choiceIds": [
        "A",
        "B",
        "C"
      ],
      "correctChoiceIds": [
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.networking-basics.checkpoint.transport.v1",
      "objectiveId": "transport",
      "questionId": "fundamentals.networking-basics.checkpoint.transport.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "transport",
      "selectionPolarity": "correct",
      "source": {
        "label": "Amazon VPC security group rules",
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:http-tls:concept:1",
    "kind": "slide",
    "position": 16,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:http-tls:example:1",
    "kind": "slide",
    "position": 17,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:http-tls:example:2",
    "kind": "slide",
    "position": 18,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:http-tls:misconception:1",
    "kind": "slide",
    "position": 19,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:http-tls:takeaway:1",
    "kind": "slide",
    "position": 20,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:checkpoint:fundamentals.networking-basics.checkpoint.http-tls.v1",
    "kind": "checkpoint",
    "position": 21,
    "question": {
      "category": "fundamentals.networking-basics",
      "choiceIds": [
        "A",
        "B",
        "C"
      ],
      "correctChoiceIds": [
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.networking-basics.checkpoint.http-tls.v1",
      "objectiveId": "http-tls",
      "questionId": "fundamentals.networking-basics.checkpoint.http-tls.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "http-tls",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS Certificate Manager User Guide",
        "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:diagnosis:concept:1",
    "kind": "slide",
    "position": 22,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:diagnosis:example:1",
    "kind": "slide",
    "position": 23,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:diagnosis:example:2",
    "kind": "slide",
    "position": 24,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:diagnosis:misconception:1",
    "kind": "slide",
    "position": 25,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:section:diagnosis:takeaway:1",
    "kind": "slide",
    "position": 26,
    "required": true
  },
  {
    "id": "fundamentals.networking-basics:checkpoint:fundamentals.networking-basics.checkpoint.diagnosis.v1",
    "kind": "checkpoint",
    "position": 27,
    "question": {
      "category": "fundamentals.networking-basics",
      "choiceIds": [
        "A",
        "B",
        "C"
      ],
      "correctChoiceIds": [
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.networking-basics.checkpoint.diagnosis.v1",
      "objectiveId": "diagnosis",
      "questionId": "fundamentals.networking-basics.checkpoint.diagnosis.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "diagnosis",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS Certificate Manager User Guide",
        "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  }
]$kaq_plan_5_0$::jsonb,
    $kaq_final_5_0$[
  {
    "category": "fundamentals.networking-basics",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-network-001",
    "objectiveId": "ip-port",
    "questionId": "fund-network-001",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "ip-port",
    "selectionPolarity": "correct",
    "source": {
      "label": "Amazon VPC security group rules",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 0
  },
  {
    "category": "fundamentals.networking-basics",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-network-002",
    "objectiveId": "ip-port",
    "questionId": "fund-network-002",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "ip-port",
    "selectionPolarity": "correct",
    "source": {
      "label": "Amazon VPC security group rules",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 1
  },
  {
    "category": "fundamentals.networking-basics",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-network-101",
    "objectiveId": "transport",
    "questionId": "fund-network-101",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "transport",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Amazon VPC security group rules",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 2
  },
  {
    "category": "fundamentals.networking-basics",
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
    "explanationRef": "final:fund-network-102",
    "objectiveId": "transport",
    "questionId": "fund-network-102",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "transport",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Amazon VPC security group rules",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 3
  },
  {
    "category": "fundamentals.networking-basics",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-network-103",
    "objectiveId": "transport",
    "questionId": "fund-network-103",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "transport",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Amazon VPC security group rules",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 4
  },
  {
    "category": "fundamentals.networking-basics",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-network-104",
    "objectiveId": "http-tls",
    "questionId": "fund-network-104",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "http-tls",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS Certificate Manager User Guide",
      "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 5
  },
  {
    "category": "fundamentals.networking-basics",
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
    "explanationRef": "final:fund-network-105",
    "objectiveId": "http-tls",
    "questionId": "fund-network-105",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "http-tls",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS Certificate Manager User Guide",
      "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 6
  },
  {
    "category": "fundamentals.networking-basics",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-network-106",
    "objectiveId": "http-tls",
    "questionId": "fund-network-106",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "http-tls",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS Certificate Manager User Guide",
      "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 7
  },
  {
    "category": "fundamentals.networking-basics",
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
    "explanationRef": "final:fund-network-107",
    "objectiveId": "diagnosis",
    "questionId": "fund-network-107",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "diagnosis",
    "selectionPolarity": "correct",
    "source": {
      "label": "Amazon VPC security group rules",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 8
  },
  {
    "category": "fundamentals.networking-basics",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correctChoiceIds": [
      "B",
      "D"
    ],
    "explanationRef": "final:fund-network-108",
    "objectiveId": "diagnosis",
    "questionId": "fund-network-108",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "diagnosis",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Amazon VPC security group rules",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 9
  },
  {
    "category": "fundamentals.networking-basics",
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
    "explanationRef": "final:fund-network-109",
    "objectiveId": "ip-port",
    "questionId": "fund-network-109",
    "requiredChoices": 2,
    "revision": 4,
    "sectionId": "ip-port",
    "selectionPolarity": "correct",
    "source": {
      "label": "Configure security group rules",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 10
  },
  {
    "category": "fundamentals.networking-basics",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correctChoiceIds": [
      "B",
      "D"
    ],
    "explanationRef": "final:fund-network-110",
    "objectiveId": "diagnosis",
    "questionId": "fund-network-110",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "diagnosis",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Amazon VPC security group rules",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 11
  }
]$kaq_final_5_0$::jsonb),
  ('fundamentals.domain-dns', '712aec933c1990135013d4c51c9aa0d5f9af8b87b92e8c5b02556ddb755a61ae', decode('eb3854eddaf5fe7cbec1c12341dc85f22892b76ea048b83d5448e482acd9103c', 'hex'),
    $kaq_plan_6_0$[
  {
    "id": "fundamentals.domain-dns:intro:orientation:1",
    "kind": "slide",
    "position": 1,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:intro:objectives:1",
    "kind": "slide",
    "position": 2,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:intro:objectives:2",
    "kind": "slide",
    "position": 3,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:resolution:concept:1",
    "kind": "slide",
    "position": 4,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:resolution:example:1",
    "kind": "slide",
    "position": 5,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:resolution:example:2",
    "kind": "slide",
    "position": 6,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:resolution:misconception:1",
    "kind": "slide",
    "position": 7,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:resolution:takeaway:1",
    "kind": "slide",
    "position": 8,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:checkpoint:fundamentals.domain-dns.checkpoint.resolution.v1",
    "kind": "checkpoint",
    "position": 9,
    "question": {
      "category": "fundamentals.domain-dns",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.domain-dns.checkpoint.resolution.v1",
      "objectiveId": "resolution",
      "questionId": "fundamentals.domain-dns.checkpoint.resolution.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "resolution",
      "selectionPolarity": "correct",
      "source": {
        "label": "Route 53 VPC Resolver",
        "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:records:concept:1",
    "kind": "slide",
    "position": 10,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:records:example:1",
    "kind": "slide",
    "position": 11,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:records:example:2",
    "kind": "slide",
    "position": 12,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:records:misconception:1",
    "kind": "slide",
    "position": 13,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:records:takeaway:1",
    "kind": "slide",
    "position": 14,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:checkpoint:fundamentals.domain-dns.checkpoint.records.v1",
    "kind": "checkpoint",
    "position": 15,
    "question": {
      "category": "fundamentals.domain-dns",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "C"
      ],
      "explanationRef": "checkpoint:fundamentals.domain-dns.checkpoint.records.v1",
      "objectiveId": "records",
      "questionId": "fundamentals.domain-dns.checkpoint.records.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "records",
      "selectionPolarity": "correct",
      "source": {
        "label": "Choosing alias and non-alias records",
        "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:ttl:concept:1",
    "kind": "slide",
    "position": 16,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:ttl:example:1",
    "kind": "slide",
    "position": 17,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:ttl:example:2",
    "kind": "slide",
    "position": 18,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:ttl:misconception:1",
    "kind": "slide",
    "position": 19,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:ttl:takeaway:1",
    "kind": "slide",
    "position": 20,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:checkpoint:fundamentals.domain-dns.checkpoint.ttl.v1",
    "kind": "checkpoint",
    "position": 21,
    "question": {
      "category": "fundamentals.domain-dns",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "B"
      ],
      "explanationRef": "checkpoint:fundamentals.domain-dns.checkpoint.ttl.v1",
      "objectiveId": "ttl",
      "questionId": "fundamentals.domain-dns.checkpoint.ttl.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "ttl",
      "selectionPolarity": "correct",
      "source": {
        "label": "Route 53 DNS settings not in effect",
        "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:boundary:concept:1",
    "kind": "slide",
    "position": 22,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:boundary:example:1",
    "kind": "slide",
    "position": 23,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:boundary:example:2",
    "kind": "slide",
    "position": 24,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:boundary:misconception:1",
    "kind": "slide",
    "position": 25,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:section:boundary:takeaway:1",
    "kind": "slide",
    "position": 26,
    "required": true
  },
  {
    "id": "fundamentals.domain-dns:checkpoint:fundamentals.domain-dns.checkpoint.boundary.v1",
    "kind": "checkpoint",
    "position": 27,
    "question": {
      "category": "fundamentals.domain-dns",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "D"
      ],
      "explanationRef": "checkpoint:fundamentals.domain-dns.checkpoint.boundary.v1",
      "objectiveId": "boundary",
      "questionId": "fundamentals.domain-dns.checkpoint.boundary.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "boundary",
      "selectionPolarity": "correct",
      "source": {
        "label": "Route 53 health checks and routing",
        "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  }
]$kaq_plan_6_0$::jsonb,
    $kaq_final_6_0$[
  {
    "category": "ドメインとDNS",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B",
      "C"
    ],
    "explanationRef": "final:fund-dns-001",
    "objectiveId": "resolution",
    "questionId": "fund-dns-001",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "resolution",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Amazon Route 53 concepts",
      "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 0
  },
  {
    "category": "ドメインとDNS",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A",
      "C"
    ],
    "explanationRef": "final:fund-dns-002",
    "objectiveId": "resolution",
    "questionId": "fund-dns-002",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "resolution",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Route 53 VPC Resolver",
      "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 1
  },
  {
    "category": "ドメインとDNS",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A",
      "B"
    ],
    "explanationRef": "final:fund-dns-101",
    "objectiveId": "records",
    "questionId": "fund-dns-101",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "records",
    "selectionPolarity": "correct",
    "source": {
      "label": "Route 53 supported DNS record types",
      "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 2
  },
  {
    "category": "ドメインとDNS",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-dns-102",
    "objectiveId": "records",
    "questionId": "fund-dns-102",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "records",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Choosing alias and non-alias records",
      "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 3
  },
  {
    "category": "ドメインとDNS",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-dns-103",
    "objectiveId": "records",
    "questionId": "fund-dns-103",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "records",
    "selectionPolarity": "correct",
    "source": {
      "label": "Route 53 supported DNS record types",
      "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 4
  },
  {
    "category": "ドメインとDNS",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-dns-104",
    "objectiveId": "boundary",
    "questionId": "fund-dns-104",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "boundary",
    "selectionPolarity": "correct",
    "source": {
      "label": "Route 53 supported DNS record types",
      "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 5
  },
  {
    "category": "ドメインとDNS",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-dns-105",
    "objectiveId": "ttl",
    "questionId": "fund-dns-105",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "ttl",
    "selectionPolarity": "correct",
    "source": {
      "label": "Route 53 DNS settings not in effect",
      "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 6
  },
  {
    "category": "ドメインとDNS",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B",
      "C"
    ],
    "explanationRef": "final:fund-dns-106",
    "objectiveId": "ttl",
    "questionId": "fund-dns-106",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "ttl",
    "selectionPolarity": "correct",
    "source": {
      "label": "Route 53 DNS best practices",
      "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 7
  },
  {
    "category": "ドメインとDNS",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-dns-107",
    "objectiveId": "ttl",
    "questionId": "fund-dns-107",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "ttl",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Route 53 DNS best practices",
      "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 8
  },
  {
    "category": "ドメインとDNS",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-dns-108",
    "objectiveId": "boundary",
    "questionId": "fund-dns-108",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "boundary",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Amazon Route 53 concepts",
      "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 9
  },
  {
    "category": "ドメインとDNS",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B",
      "C"
    ],
    "explanationRef": "final:fund-dns-109",
    "objectiveId": "boundary",
    "questionId": "fund-dns-109",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "boundary",
    "selectionPolarity": "correct",
    "source": {
      "label": "Route 53 health checks and routing",
      "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 10
  },
  {
    "category": "ドメインとDNS",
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
    "explanationRef": "final:fund-dns-110",
    "objectiveId": "resolution",
    "questionId": "fund-dns-110",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "resolution",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Route 53 VPC Resolver",
      "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 11
  }
]$kaq_final_6_0$::jsonb),
  ('fundamentals.cidr-subnets', '7e4eabc3caf5bda0aa9fa2744957e8d4100702e0da95a5b36ae86dfeba777ffd', decode('c08b23e3e40883eb1d5266dca5b971344e69e16d2e3f51eea3dd454493b1b0fb', 'hex'),
    $kaq_plan_7_0$[
  {
    "id": "fundamentals.cidr-subnets:intro:orientation:1",
    "kind": "slide",
    "position": 1,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:intro:objectives:1",
    "kind": "slide",
    "position": 2,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:intro:objectives:2",
    "kind": "slide",
    "position": 3,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:cidr:concept:1",
    "kind": "slide",
    "position": 4,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:cidr:example:1",
    "kind": "slide",
    "position": 5,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:cidr:example:2",
    "kind": "slide",
    "position": 6,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:cidr:misconception:1",
    "kind": "slide",
    "position": 7,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:cidr:takeaway:1",
    "kind": "slide",
    "position": 8,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:checkpoint:fundamentals.cidr-subnets.checkpoint.cidr.v1",
    "kind": "checkpoint",
    "position": 9,
    "question": {
      "category": "fundamentals.cidr-subnets",
      "choiceIds": [
        "A",
        "B",
        "C"
      ],
      "correctChoiceIds": [
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.cidr-subnets.checkpoint.cidr.v1",
      "objectiveId": "cidr",
      "questionId": "fundamentals.cidr-subnets.checkpoint.cidr.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "cidr",
      "selectionPolarity": "correct",
      "source": {
        "label": "Subnet CIDR blocks",
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:planning:concept:1",
    "kind": "slide",
    "position": 10,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:planning:example:1",
    "kind": "slide",
    "position": 11,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:planning:example:2",
    "kind": "slide",
    "position": 12,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:planning:misconception:1",
    "kind": "slide",
    "position": 13,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:planning:takeaway:1",
    "kind": "slide",
    "position": 14,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:checkpoint:fundamentals.cidr-subnets.checkpoint.planning.v1",
    "kind": "checkpoint",
    "position": 15,
    "question": {
      "category": "fundamentals.cidr-subnets",
      "choiceIds": [
        "A",
        "B",
        "C"
      ],
      "correctChoiceIds": [
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.cidr-subnets.checkpoint.planning.v1",
      "objectiveId": "planning",
      "questionId": "fundamentals.cidr-subnets.checkpoint.planning.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "planning",
      "selectionPolarity": "correct",
      "source": {
        "label": "VPC subnet basics",
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:reserved:concept:1",
    "kind": "slide",
    "position": 16,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:reserved:example:1",
    "kind": "slide",
    "position": 17,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:reserved:example:2",
    "kind": "slide",
    "position": 18,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:reserved:misconception:1",
    "kind": "slide",
    "position": 19,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:reserved:takeaway:1",
    "kind": "slide",
    "position": 20,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:checkpoint:fundamentals.cidr-subnets.checkpoint.reserved.v1",
    "kind": "checkpoint",
    "position": 21,
    "question": {
      "category": "fundamentals.cidr-subnets",
      "choiceIds": [
        "A",
        "B",
        "C"
      ],
      "correctChoiceIds": [
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.cidr-subnets.checkpoint.reserved.v1",
      "objectiveId": "reserved",
      "questionId": "fundamentals.cidr-subnets.checkpoint.reserved.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "reserved",
      "selectionPolarity": "correct",
      "source": {
        "label": "Subnet CIDR blocks",
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:public:concept:1",
    "kind": "slide",
    "position": 22,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:public:concept:2",
    "kind": "slide",
    "position": 23,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:public:example:1",
    "kind": "slide",
    "position": 24,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:public:example:2",
    "kind": "slide",
    "position": 25,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:public:misconception:1",
    "kind": "slide",
    "position": 26,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:section:public:takeaway:1",
    "kind": "slide",
    "position": 27,
    "required": true
  },
  {
    "id": "fundamentals.cidr-subnets:checkpoint:fundamentals.cidr-subnets.checkpoint.public.v1",
    "kind": "checkpoint",
    "position": 28,
    "question": {
      "category": "fundamentals.cidr-subnets",
      "choiceIds": [
        "A",
        "B",
        "C"
      ],
      "correctChoiceIds": [
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.cidr-subnets.checkpoint.public.v1",
      "objectiveId": "public",
      "questionId": "fundamentals.cidr-subnets.checkpoint.public.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "public",
      "selectionPolarity": "correct",
      "source": {
        "label": "Subnet route tables",
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  }
]$kaq_plan_7_0$::jsonb,
    $kaq_final_7_0$[
  {
    "category": "fundamentals.cidr-subnets",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-cidr-001",
    "objectiveId": "cidr",
    "questionId": "fund-cidr-001",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "cidr",
    "selectionPolarity": "correct",
    "source": {
      "label": "Subnet CIDR blocks",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 0
  },
  {
    "category": "fundamentals.cidr-subnets",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-cidr-002",
    "objectiveId": "cidr",
    "questionId": "fund-cidr-002",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "cidr",
    "selectionPolarity": "correct",
    "source": {
      "label": "Subnet CIDR blocks",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 1
  },
  {
    "category": "fundamentals.cidr-subnets",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "C"
    ],
    "explanationRef": "final:fund-cidr-101",
    "objectiveId": "cidr",
    "questionId": "fund-cidr-101",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "cidr",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Subnet CIDR blocks",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 2
  },
  {
    "category": "fundamentals.cidr-subnets",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-cidr-102",
    "objectiveId": "planning",
    "questionId": "fund-cidr-102",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "planning",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "VPC subnet basics",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 3
  },
  {
    "category": "fundamentals.cidr-subnets",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correctChoiceIds": [
      "A",
      "D"
    ],
    "explanationRef": "final:fund-cidr-103",
    "objectiveId": "planning",
    "questionId": "fund-cidr-103",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "planning",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "VPC subnet basics",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 4
  },
  {
    "category": "fundamentals.cidr-subnets",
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
    "explanationRef": "final:fund-cidr-104",
    "objectiveId": "planning",
    "questionId": "fund-cidr-104",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "planning",
    "selectionPolarity": "correct",
    "source": {
      "label": "VPC subnet basics",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 5
  },
  {
    "category": "fundamentals.cidr-subnets",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-cidr-105",
    "objectiveId": "reserved",
    "questionId": "fund-cidr-105",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "reserved",
    "selectionPolarity": "correct",
    "source": {
      "label": "Subnet CIDR blocks",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 6
  },
  {
    "category": "fundamentals.cidr-subnets",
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
    "explanationRef": "final:fund-cidr-106",
    "objectiveId": "reserved",
    "questionId": "fund-cidr-106",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "reserved",
    "selectionPolarity": "correct",
    "source": {
      "label": "Subnet CIDR blocks",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 7
  },
  {
    "category": "fundamentals.cidr-subnets",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-cidr-107",
    "objectiveId": "reserved",
    "questionId": "fund-cidr-107",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "reserved",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Subnet CIDR blocks",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 8
  },
  {
    "category": "fundamentals.cidr-subnets",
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
    "explanationRef": "final:fund-cidr-108",
    "objectiveId": "public",
    "questionId": "fund-cidr-108",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "public",
    "selectionPolarity": "correct",
    "source": {
      "label": "Subnet route tables",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 9
  },
  {
    "category": "fundamentals.cidr-subnets",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correctChoiceIds": [
      "B",
      "D"
    ],
    "explanationRef": "final:fund-cidr-109",
    "objectiveId": "public",
    "questionId": "fund-cidr-109",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "public",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Amazon VPC security group rules",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 10
  },
  {
    "category": "fundamentals.cidr-subnets",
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
    "explanationRef": "final:fund-cidr-110",
    "objectiveId": "public",
    "questionId": "fund-cidr-110",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "public",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Subnet route tables",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 11
  }
]$kaq_final_7_0$::jsonb),
  ('fundamentals.routing-connectivity', '6c88bb3332969a828593bb1eee9927f8edc6c7d63459a5d755faa0ab35e8ac7a', decode('7acc26672e68697133e99cad3ed3ef240faf020f21d0c4037ad403145c486546', 'hex'),
    $kaq_plan_8_0$[
  {
    "id": "fundamentals.routing-connectivity:intro:orientation:1",
    "kind": "slide",
    "position": 1,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:intro:objectives:1",
    "kind": "slide",
    "position": 2,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:intro:objectives:2",
    "kind": "slide",
    "position": 3,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:route-selection:concept:1",
    "kind": "slide",
    "position": 4,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:route-selection:example:1",
    "kind": "slide",
    "position": 5,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:route-selection:example:2",
    "kind": "slide",
    "position": 6,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:route-selection:misconception:1",
    "kind": "slide",
    "position": 7,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:route-selection:takeaway:1",
    "kind": "slide",
    "position": 8,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:checkpoint:fundamentals.routing-connectivity.checkpoint.route-selection.v1",
    "kind": "checkpoint",
    "position": 9,
    "question": {
      "category": "fundamentals.routing-connectivity",
      "choiceIds": [
        "A",
        "B",
        "C"
      ],
      "correctChoiceIds": [
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.routing-connectivity.checkpoint.route-selection.v1",
      "objectiveId": "route-1",
      "questionId": "fundamentals.routing-connectivity.checkpoint.route-selection.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "route-selection",
      "selectionPolarity": "correct",
      "source": {
        "label": "Subnet route tables",
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:internet-egress:concept:1",
    "kind": "slide",
    "position": 10,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:internet-egress:concept:2",
    "kind": "slide",
    "position": 11,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:internet-egress:example:1",
    "kind": "slide",
    "position": 12,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:internet-egress:example:2",
    "kind": "slide",
    "position": 13,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:internet-egress:misconception:1",
    "kind": "slide",
    "position": 14,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:internet-egress:takeaway:1",
    "kind": "slide",
    "position": 15,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:checkpoint:fundamentals.routing-connectivity.checkpoint.internet-egress.v1",
    "kind": "checkpoint",
    "position": 16,
    "question": {
      "category": "fundamentals.routing-connectivity",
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
      "explanationRef": "checkpoint:fundamentals.routing-connectivity.checkpoint.internet-egress.v1",
      "objectiveId": "route-2",
      "questionId": "fundamentals.routing-connectivity.checkpoint.internet-egress.v1",
      "requiredChoices": 2,
      "revision": 2,
      "sectionId": "internet-egress",
      "selectionPolarity": "correct",
      "source": {
        "label": "Example routing options",
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/route-table-options.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:traffic-controls:concept:1",
    "kind": "slide",
    "position": 17,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:traffic-controls:example:1",
    "kind": "slide",
    "position": 18,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:traffic-controls:example:2",
    "kind": "slide",
    "position": 19,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:traffic-controls:misconception:1",
    "kind": "slide",
    "position": 20,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:traffic-controls:takeaway:1",
    "kind": "slide",
    "position": 21,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:checkpoint:fundamentals.routing-connectivity.checkpoint.traffic-controls.v1",
    "kind": "checkpoint",
    "position": 22,
    "question": {
      "category": "fundamentals.routing-connectivity",
      "choiceIds": [
        "A",
        "B",
        "C"
      ],
      "correctChoiceIds": [
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.routing-connectivity.checkpoint.traffic-controls.v1",
      "objectiveId": "route-3",
      "questionId": "fundamentals.routing-connectivity.checkpoint.traffic-controls.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "traffic-controls",
      "selectionPolarity": "correct",
      "source": {
        "label": "Network ACLs",
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:private-paths:concept:1",
    "kind": "slide",
    "position": 23,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:private-paths:example:1",
    "kind": "slide",
    "position": 24,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:private-paths:example:2",
    "kind": "slide",
    "position": 25,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:private-paths:misconception:1",
    "kind": "slide",
    "position": 26,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:section:private-paths:takeaway:1",
    "kind": "slide",
    "position": 27,
    "required": true
  },
  {
    "id": "fundamentals.routing-connectivity:checkpoint:fundamentals.routing-connectivity.checkpoint.private-paths.v1",
    "kind": "checkpoint",
    "position": 28,
    "question": {
      "category": "fundamentals.routing-connectivity",
      "choiceIds": [
        "A",
        "B",
        "C"
      ],
      "correctChoiceIds": [
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.routing-connectivity.checkpoint.private-paths.v1",
      "objectiveId": "route-4",
      "questionId": "fundamentals.routing-connectivity.checkpoint.private-paths.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "private-paths",
      "selectionPolarity": "correct",
      "source": {
        "label": "VPC peering connections",
        "url": "https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  }
]$kaq_plan_8_0$::jsonb,
    $kaq_final_8_0$[
  {
    "category": "fundamentals.routing-connectivity",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-route-001",
    "objectiveId": "route-1",
    "questionId": "fund-route-001",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "route-selection",
    "selectionPolarity": "correct",
    "source": {
      "label": "Configure route tables",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 0
  },
  {
    "category": "fundamentals.routing-connectivity",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "C"
    ],
    "explanationRef": "final:fund-route-002",
    "objectiveId": "route-1",
    "questionId": "fund-route-002",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "route-selection",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Subnet route tables",
      "url": "https://docs.aws.amazon.com/ja_jp/vpc/latest/userguide/subnet-route-tables.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 1
  },
  {
    "category": "fundamentals.routing-connectivity",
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
    "explanationRef": "final:fund-route-003",
    "objectiveId": "route-1",
    "questionId": "fund-route-003",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "route-selection",
    "selectionPolarity": "correct",
    "source": {
      "label": "VPC peering connections",
      "url": "https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 2
  },
  {
    "category": "fundamentals.routing-connectivity",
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
    "explanationRef": "final:fund-route-004",
    "objectiveId": "route-2",
    "questionId": "fund-route-004",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "internet-egress",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Subnet route tables",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 3
  },
  {
    "category": "fundamentals.routing-connectivity",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-route-005",
    "objectiveId": "route-2",
    "questionId": "fund-route-005",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "internet-egress",
    "selectionPolarity": "correct",
    "source": {
      "label": "Example routing options",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/route-table-options.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 4
  },
  {
    "category": "fundamentals.routing-connectivity",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "C"
    ],
    "explanationRef": "final:fund-route-006",
    "objectiveId": "route-2",
    "questionId": "fund-route-006",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "internet-egress",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "NAT ゲートウェイのトラブルシューティング",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 5
  },
  {
    "category": "fundamentals.routing-connectivity",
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
    "explanationRef": "final:fund-route-007",
    "objectiveId": "route-3",
    "questionId": "fund-route-007",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "traffic-controls",
    "selectionPolarity": "correct",
    "source": {
      "label": "Network ACLs",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 6
  },
  {
    "category": "fundamentals.routing-connectivity",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correctChoiceIds": [
      "B",
      "D"
    ],
    "explanationRef": "final:fund-route-008",
    "objectiveId": "route-3",
    "questionId": "fund-route-008",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "traffic-controls",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Network ACLs",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 7
  },
  {
    "category": "fundamentals.routing-connectivity",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-route-009",
    "objectiveId": "route-3",
    "questionId": "fund-route-009",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "traffic-controls",
    "selectionPolarity": "correct",
    "source": {
      "label": "Configure route tables",
      "url": "https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 8
  },
  {
    "category": "fundamentals.routing-connectivity",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-route-010",
    "objectiveId": "route-4",
    "questionId": "fund-route-010",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "private-paths",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "VPC endpoints",
      "url": "https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 9
  },
  {
    "category": "fundamentals.routing-connectivity",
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
    "explanationRef": "final:fund-route-011",
    "objectiveId": "route-4",
    "questionId": "fund-route-011",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "private-paths",
    "selectionPolarity": "correct",
    "source": {
      "label": "VPC peering connections",
      "url": "https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 10
  },
  {
    "category": "fundamentals.routing-connectivity",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correctChoiceIds": [
      "B",
      "D"
    ],
    "explanationRef": "final:fund-route-012",
    "objectiveId": "route-4",
    "questionId": "fund-route-012",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "private-paths",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "VPC endpoints",
      "url": "https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints.html"
    },
    "sourceVersion": "2026-11-rebuild",
    "position": 11
  }
]$kaq_final_8_0$::jsonb),
  ('fundamentals.observability', '263dbccbbb4c1d80c2dbd0199a35c85c7f2d8fcc21a85f468bb3482479565f6d', decode('cedac2ab14227d2c4de48e2a3684ea48d2911d6a9016f753534ea608a1c6a370', 'hex'),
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
    "revision": 2,
    "sectionId": "signals",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS Well-Architected Framework: 基本的な可観測性",
      "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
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
    "revision": 2,
    "sectionId": "objectives",
    "selectionPolarity": "correct",
    "source": {
      "label": "Amazon CloudWatch: サービスレベル目標（SLO）",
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

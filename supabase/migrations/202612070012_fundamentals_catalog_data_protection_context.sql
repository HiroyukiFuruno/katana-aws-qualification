-- Generated from public/fundamentals/delivery/trustedCatalog.json. Do not edit manually.
-- The hash is Node canonical JSON SHA-256, stored as decode(hex, 'hex').
begin;

insert into public.published_fundamentals_catalogs (
  unit_id, content_version, content_hash, plan, final_questions
) values
  ('fundamentals.data-protection', 'b8dc93deead14b0586a29b7ca31dfa3633af185a37f30509dea73f23bf8036ff', decode('59fdef77be4a631349adb27004215f82a4fc845908eb70dab2f71491975d62d5', 'hex'),
    $kaq_plan_4_0$[
  {
    "id": "fundamentals.data-protection:intro:orientation:1",
    "kind": "slide",
    "position": 1,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:intro:objectives:1",
    "kind": "slide",
    "position": 2,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:intro:objectives:2",
    "kind": "slide",
    "position": 3,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:encryption:concept:1",
    "kind": "slide",
    "position": 4,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:encryption:example:1",
    "kind": "slide",
    "position": 5,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:encryption:example:2",
    "kind": "slide",
    "position": 6,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:encryption:misconception:1",
    "kind": "slide",
    "position": 7,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:encryption:takeaway:1",
    "kind": "slide",
    "position": 8,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:checkpoint:fundamentals.data-protection.checkpoint.encryption.v1",
    "kind": "checkpoint",
    "position": 9,
    "question": {
      "category": "fundamentals.data-protection",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.data-protection.checkpoint.encryption.v1",
      "objectiveId": "encryption",
      "questionId": "fundamentals.data-protection.checkpoint.encryption.v1",
      "requiredChoices": 1,
      "revision": 3,
      "sectionId": "encryption",
      "selectionPolarity": "correct",
      "source": {
        "label": "Amazon S3 default encryption",
        "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:kms:concept:1",
    "kind": "slide",
    "position": 10,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:kms:example:1",
    "kind": "slide",
    "position": 11,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:kms:example:2",
    "kind": "slide",
    "position": 12,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:kms:misconception:1",
    "kind": "slide",
    "position": 13,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:kms:takeaway:1",
    "kind": "slide",
    "position": 14,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:checkpoint:fundamentals.data-protection.checkpoint.kms.v1",
    "kind": "checkpoint",
    "position": 15,
    "question": {
      "category": "fundamentals.data-protection",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "C"
      ],
      "explanationRef": "checkpoint:fundamentals.data-protection.checkpoint.kms.v1",
      "objectiveId": "kms",
      "questionId": "fundamentals.data-protection.checkpoint.kms.v1",
      "requiredChoices": 1,
      "revision": 3,
      "sectionId": "kms",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS KMS key policies",
        "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:recovery:concept:1",
    "kind": "slide",
    "position": 16,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:recovery:example:1",
    "kind": "slide",
    "position": 17,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:recovery:example:2",
    "kind": "slide",
    "position": 18,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:recovery:misconception:1",
    "kind": "slide",
    "position": 19,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:recovery:takeaway:1",
    "kind": "slide",
    "position": 20,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:checkpoint:fundamentals.data-protection.checkpoint.recovery.v1",
    "kind": "checkpoint",
    "position": 21,
    "question": {
      "category": "fundamentals.data-protection",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "B"
      ],
      "explanationRef": "checkpoint:fundamentals.data-protection.checkpoint.recovery.v1",
      "objectiveId": "recovery",
      "questionId": "fundamentals.data-protection.checkpoint.recovery.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "recovery",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS Backup restore testing",
        "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:secrets:concept:1",
    "kind": "slide",
    "position": 22,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:secrets:example:1",
    "kind": "slide",
    "position": 23,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:secrets:example:2",
    "kind": "slide",
    "position": 24,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:secrets:misconception:1",
    "kind": "slide",
    "position": 25,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:section:secrets:takeaway:1",
    "kind": "slide",
    "position": 26,
    "required": true
  },
  {
    "id": "fundamentals.data-protection:checkpoint:fundamentals.data-protection.checkpoint.secrets.v1",
    "kind": "checkpoint",
    "position": 27,
    "question": {
      "category": "fundamentals.data-protection",
      "choiceIds": [
        "A",
        "B",
        "C",
        "D"
      ],
      "correctChoiceIds": [
        "D"
      ],
      "explanationRef": "checkpoint:fundamentals.data-protection.checkpoint.secrets.v1",
      "objectiveId": "secrets",
      "questionId": "fundamentals.data-protection.checkpoint.secrets.v1",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "secrets",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS Secrets Manager User Guide",
        "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  }
]$kaq_plan_4_0$::jsonb,
    $kaq_final_4_0$[
  {
    "category": "データ保護",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-data-101",
    "objectiveId": "encryption",
    "questionId": "fund-data-101",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "encryption",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS data protection",
      "url": "https://docs.aws.amazon.com/security/latest/userguide/data-protection.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 0
  },
  {
    "category": "データ保護",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-data-102",
    "objectiveId": "encryption",
    "questionId": "fund-data-102",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "encryption",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "Amazon S3 SSE-KMS",
      "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 1
  },
  {
    "category": "データ保護",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A",
      "C"
    ],
    "explanationRef": "final:fund-data-103",
    "objectiveId": "encryption",
    "questionId": "fund-data-103",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "encryption",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS data protection",
      "url": "https://docs.aws.amazon.com/security/latest/userguide/data-protection.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 2
  },
  {
    "category": "データ保護",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B",
      "C"
    ],
    "explanationRef": "final:fund-data-104",
    "objectiveId": "kms",
    "questionId": "fund-data-104",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "kms",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS KMS key policies",
      "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 3
  },
  {
    "category": "データ保護",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-data-105",
    "objectiveId": "kms",
    "questionId": "fund-data-105",
    "requiredChoices": 1,
    "revision": 4,
    "sectionId": "kms",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS KMS key policies",
      "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 4
  },
  {
    "category": "データ保護",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A",
      "C"
    ],
    "explanationRef": "final:fund-data-106",
    "objectiveId": "kms",
    "questionId": "fund-data-106",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "kms",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS KMS key access and permissions",
      "url": "https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 5
  },
  {
    "category": "データ保護",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A",
      "B"
    ],
    "explanationRef": "final:fund-data-107",
    "objectiveId": "recovery",
    "questionId": "fund-data-107",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "recovery",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS Backup restore testing",
      "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 6
  },
  {
    "category": "データ保護",
    "choiceIds": [
      "A",
      "B",
      "C",
      "D"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-data-108",
    "objectiveId": "recovery",
    "questionId": "fund-data-108",
    "requiredChoices": 1,
    "revision": 2,
    "sectionId": "recovery",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS Backup restore testing",
      "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 7
  },
  {
    "category": "データ保護",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A",
      "B"
    ],
    "explanationRef": "final:fund-data-109",
    "objectiveId": "recovery",
    "questionId": "fund-data-109",
    "requiredChoices": 2,
    "revision": 3,
    "sectionId": "recovery",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS Backup restore testing",
      "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 8
  },
  {
    "category": "データ保護",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-data-110",
    "objectiveId": "secrets",
    "questionId": "fund-data-110",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "secrets",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS Secrets Manager User Guide",
      "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 9
  },
  {
    "category": "データ保護",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-data-111",
    "objectiveId": "secrets",
    "questionId": "fund-data-111",
    "requiredChoices": 1,
    "revision": 3,
    "sectionId": "secrets",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS Secrets Manager retrieving secrets",
      "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 10
  },
  {
    "category": "データ保護",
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
    "explanationRef": "final:fund-data-112",
    "objectiveId": "secrets",
    "questionId": "fund-data-112",
    "requiredChoices": 2,
    "revision": 2,
    "sectionId": "secrets",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS Secrets Manager rotation schedules",
      "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 11
  }
]$kaq_final_4_0$::jsonb)
;

commit;

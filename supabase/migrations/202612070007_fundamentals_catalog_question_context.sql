-- Generated from public/fundamentals/delivery/trustedCatalog.json. Do not edit manually.
-- The hash is Node canonical JSON SHA-256, stored as decode(hex, 'hex').
begin;

insert into public.published_fundamentals_catalogs (
  unit_id, content_version, content_hash, plan, final_questions
) values
  ('fundamentals.core-services', '8f8712d54065452cbb5fabc5579bbe4ebfc71203739a474b9a139d8c6befedfe', decode('7d0985c871205f79789ccb6a91a263b5e4e1c72cd5b2dabb64f27effd50b83a6', 'hex'),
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
    "revision": 4,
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
  ('fundamentals.domain-dns', 'b40b0223d249a5ffd6bf65a3f60809f203137736eb391493120628a43934afd6', decode('a62225d00001787d0db46549fb958c2fc736285dfa9dad4df3c93acf956073bc', 'hex'),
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
    "revision": 3,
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
  ('fundamentals.cicd', '56e33fc8151ed72f777131bdb61813adc50eab7c1d538a68cd2617a8f70712dc', decode('7649485d76f61e2409c760ce2f16cb953a5d94d9764b1cb31dbd61b882668f3f', 'hex'),
    $kaq_plan_9_0$[
  {
    "id": "fundamentals.cicd:intro:orientation:1",
    "kind": "slide",
    "position": 1,
    "required": true
  },
  {
    "id": "fundamentals.cicd:intro:objectives:1",
    "kind": "slide",
    "position": 2,
    "required": true
  },
  {
    "id": "fundamentals.cicd:intro:objectives:2",
    "kind": "slide",
    "position": 3,
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:continuous-integration:concept:1",
    "kind": "slide",
    "position": 4,
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:continuous-integration:example:1",
    "kind": "slide",
    "position": 5,
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:continuous-integration:example:2",
    "kind": "slide",
    "position": 6,
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:continuous-integration:misconception:1",
    "kind": "slide",
    "position": 7,
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:continuous-integration:takeaway:1",
    "kind": "slide",
    "position": 8,
    "required": true
  },
  {
    "id": "fundamentals.cicd:checkpoint:fundamentals.cicd.checkpoint.continuous-integration.v2",
    "kind": "checkpoint",
    "position": 9,
    "question": {
      "category": "fundamentals.cicd",
      "choiceIds": [
        "A",
        "B",
        "C"
      ],
      "correctChoiceIds": [
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.cicd.checkpoint.continuous-integration.v2",
      "objectiveId": "cicd-1",
      "questionId": "fundamentals.cicd.checkpoint.continuous-integration.v2",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "continuous-integration",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS CodePipeline concepts",
        "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:delivery-deployment:concept:1",
    "kind": "slide",
    "position": 10,
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:delivery-deployment:example:1",
    "kind": "slide",
    "position": 11,
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:delivery-deployment:example:2",
    "kind": "slide",
    "position": 12,
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:delivery-deployment:misconception:1",
    "kind": "slide",
    "position": 13,
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:delivery-deployment:takeaway:1",
    "kind": "slide",
    "position": 14,
    "required": true
  },
  {
    "id": "fundamentals.cicd:checkpoint:fundamentals.cicd.checkpoint.delivery-deployment.v2",
    "kind": "checkpoint",
    "position": 15,
    "question": {
      "category": "fundamentals.cicd",
      "choiceIds": [
        "A",
        "B",
        "C"
      ],
      "correctChoiceIds": [
        "B"
      ],
      "explanationRef": "checkpoint:fundamentals.cicd.checkpoint.delivery-deployment.v2",
      "objectiveId": "cicd-2",
      "questionId": "fundamentals.cicd.checkpoint.delivery-deployment.v2",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "delivery-deployment",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS CodePipeline approvals",
        "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:artifacts-promotion:concept:1",
    "kind": "slide",
    "position": 16,
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:artifacts-promotion:example:1",
    "kind": "slide",
    "position": 17,
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:artifacts-promotion:example:2",
    "kind": "slide",
    "position": 18,
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:artifacts-promotion:misconception:1",
    "kind": "slide",
    "position": 19,
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:artifacts-promotion:takeaway:1",
    "kind": "slide",
    "position": 20,
    "required": true
  },
  {
    "id": "fundamentals.cicd:checkpoint:fundamentals.cicd.checkpoint.artifacts-promotion.v2",
    "kind": "checkpoint",
    "position": 21,
    "question": {
      "category": "fundamentals.cicd",
      "choiceIds": [
        "A",
        "B",
        "C"
      ],
      "correctChoiceIds": [
        "C"
      ],
      "explanationRef": "checkpoint:fundamentals.cicd.checkpoint.artifacts-promotion.v2",
      "objectiveId": "cicd-3",
      "questionId": "fundamentals.cicd.checkpoint.artifacts-promotion.v2",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "artifacts-promotion",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS CodePipeline artifacts",
        "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:quality-gates:concept:1",
    "kind": "slide",
    "position": 22,
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:quality-gates:example:1",
    "kind": "slide",
    "position": 23,
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:quality-gates:example:2",
    "kind": "slide",
    "position": 24,
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:quality-gates:misconception:1",
    "kind": "slide",
    "position": 25,
    "required": true
  },
  {
    "id": "fundamentals.cicd:section:quality-gates:takeaway:1",
    "kind": "slide",
    "position": 26,
    "required": true
  },
  {
    "id": "fundamentals.cicd:checkpoint:fundamentals.cicd.checkpoint.quality-gates.v2",
    "kind": "checkpoint",
    "position": 27,
    "question": {
      "category": "fundamentals.cicd",
      "choiceIds": [
        "A",
        "B",
        "C"
      ],
      "correctChoiceIds": [
        "A"
      ],
      "explanationRef": "checkpoint:fundamentals.cicd.checkpoint.quality-gates.v2",
      "objectiveId": "cicd-4",
      "questionId": "fundamentals.cicd.checkpoint.quality-gates.v2",
      "requiredChoices": 1,
      "revision": 2,
      "sectionId": "quality-gates",
      "selectionPolarity": "correct",
      "source": {
        "label": "AWS CodePipeline stages",
        "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
      },
      "sourceVersion": "2026-11-learning"
    },
    "required": true
  }
]$kaq_plan_9_0$::jsonb,
    $kaq_final_9_0$[
  {
    "category": "CI/CD",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-cicd-001",
    "objectiveId": "cicd-1",
    "questionId": "fund-cicd-001",
    "requiredChoices": 1,
    "revision": 4,
    "sectionId": "continuous-integration",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS CodePipeline concepts",
      "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 0
  },
  {
    "category": "CI/CD",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "C"
    ],
    "explanationRef": "final:fund-cicd-002",
    "objectiveId": "cicd-1",
    "questionId": "fund-cicd-002",
    "requiredChoices": 1,
    "revision": 4,
    "sectionId": "continuous-integration",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS CodePipeline concepts",
      "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 1
  },
  {
    "category": "CI/CD",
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
    "explanationRef": "final:fund-cicd-003",
    "objectiveId": "cicd-1",
    "questionId": "fund-cicd-003",
    "requiredChoices": 2,
    "revision": 4,
    "sectionId": "continuous-integration",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS CodePipeline concepts",
      "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 2
  },
  {
    "category": "CI/CD",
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
    "explanationRef": "final:fund-cicd-004",
    "objectiveId": "cicd-2",
    "questionId": "fund-cicd-004",
    "requiredChoices": 2,
    "revision": 4,
    "sectionId": "delivery-deployment",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS CodePipeline approvals",
      "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 3
  },
  {
    "category": "CI/CD",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-cicd-005",
    "objectiveId": "cicd-2",
    "questionId": "fund-cicd-005",
    "requiredChoices": 1,
    "revision": 4,
    "sectionId": "delivery-deployment",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS CodePipeline approvals",
      "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 4
  },
  {
    "category": "CI/CD",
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
    "explanationRef": "final:fund-cicd-006",
    "objectiveId": "cicd-2",
    "questionId": "fund-cicd-006",
    "requiredChoices": 2,
    "revision": 4,
    "sectionId": "delivery-deployment",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS CodePipeline concepts",
      "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 5
  },
  {
    "category": "CI/CD",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "C"
    ],
    "explanationRef": "final:fund-cicd-007",
    "objectiveId": "cicd-3",
    "questionId": "fund-cicd-007",
    "requiredChoices": 1,
    "revision": 4,
    "sectionId": "artifacts-promotion",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS CodePipeline artifacts",
      "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 6
  },
  {
    "category": "CI/CD",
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
    "explanationRef": "final:fund-cicd-008",
    "objectiveId": "cicd-3",
    "questionId": "fund-cicd-008",
    "requiredChoices": 2,
    "revision": 4,
    "sectionId": "artifacts-promotion",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS CodePipeline artifacts",
      "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 7
  },
  {
    "category": "CI/CD",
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
    "explanationRef": "final:fund-cicd-009",
    "objectiveId": "cicd-3",
    "questionId": "fund-cicd-009",
    "requiredChoices": 2,
    "revision": 4,
    "sectionId": "artifacts-promotion",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS CodePipeline artifacts",
      "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 8
  },
  {
    "category": "CI/CD",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "B"
    ],
    "explanationRef": "final:fund-cicd-010",
    "objectiveId": "cicd-4",
    "questionId": "fund-cicd-010",
    "requiredChoices": 1,
    "revision": 4,
    "sectionId": "quality-gates",
    "selectionPolarity": "correct",
    "source": {
      "label": "AWS CodePipeline stages",
      "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 9
  },
  {
    "category": "CI/CD",
    "choiceIds": [
      "A",
      "B",
      "C"
    ],
    "correctChoiceIds": [
      "A"
    ],
    "explanationRef": "final:fund-cicd-011",
    "objectiveId": "cicd-4",
    "questionId": "fund-cicd-011",
    "requiredChoices": 1,
    "revision": 4,
    "sectionId": "quality-gates",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS CodePipeline stages",
      "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 10
  },
  {
    "category": "CI/CD",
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
    "explanationRef": "final:fund-cicd-012",
    "objectiveId": "cicd-4",
    "questionId": "fund-cicd-012",
    "requiredChoices": 2,
    "revision": 5,
    "sectionId": "quality-gates",
    "selectionPolarity": "incorrect",
    "source": {
      "label": "AWS CodeDeploy deployment configurations",
      "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html"
    },
    "sourceVersion": "2026-11-learning",
    "position": 11
  }
]$kaq_final_9_0$::jsonb)
;

commit;

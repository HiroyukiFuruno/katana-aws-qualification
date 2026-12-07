-- Generated from public/fundamentals/delivery/trustedCatalog.json. Do not edit manually.
-- The hash is Node canonical JSON SHA-256, stored as decode(hex, 'hex').
begin;

insert into public.published_fundamentals_catalogs (
  unit_id, content_version, content_hash, plan, final_questions
) values
  ('fundamentals.networking-basics', 'c2b77b5ec15d0c0e72d5ef30358399901c74cc5f315d8a528d28bd67ed9f4769', decode('f1fd904bf31f0849522bcbc6d18b4df44e97f1946f70eaab02b41aab7b1655d5', 'hex'),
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
        "label": "RFC 768 — User Datagram Protocol",
        "url": "https://www.rfc-editor.org/rfc/rfc768"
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
]$kaq_final_5_0$::jsonb)
;

commit;

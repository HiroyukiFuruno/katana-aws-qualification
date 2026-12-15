## fund-cicd-004
- locale: de
- revision: 4
- correct: B,E
- asset SHA: ef8dc61aefe77defd12d84c9fa6fb121c308deecbac5c0d05ffbc8c450204f5d
- question SHA: f7e648a46adc8f7d7a49c9866baaf3591ee930570ddd91b96272388de66da34b
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html|https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_dev_integ_test_val_chg.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: 承認者や環境を変えてもmanual approvalを必要箇所へ限定し、無条件自動昇格にしない。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Continuous Delivery hält getestete Änderungen in einem Zustand, in dem sie jederzeit veröffentlicht werden können.",
      "explanation": "Dies ist die korrekte Beschreibung von Delivery."
    },
    {
      "id": "B",
      "text": "Continuous Delivery ist eine Methode, bei der immer ohne menschliche Genehmigung automatisch bis in die Produktion bereitgestellt wird.",
      "explanation": "Das ist falsch. Die automatische Bereitstellung bis in die Produktion ohne menschliche Genehmigung ist Continuous Deployment."
    },
    {
      "id": "C",
      "text": "Continuous Deployment ist eine Methode, bei der Änderungen, die die festgelegten Qualitäts-Gates bestanden haben, automatisch bis in die Produktion bereitgestellt werden.",
      "explanation": "Dies ist die korrekte Beschreibung von Deployment."
    },
    {
      "id": "D",
      "text": "Eine manuelle Genehmigung ersetzt keine Tests; sie kann als Entscheidungspunkt zur Prüfung von Auswirkungen und Überwachung dienen.",
      "explanation": "Dies entspricht der im Fragentext beschriebenen Rolle der Genehmigung."
    },
    {
      "id": "E",
      "text": "Wenn eine manuelle Genehmigung eingerichtet ist, müssen Builds und Tests nicht ausgeführt werden.",
      "explanation": "Das ist falsch. Eine Genehmigung ersetzt keine automatisierten Prüfungen."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-cicd-004",
  "objectiveId": "cicd-2",
  "prompt": "Die für das Release verantwortliche Person wählt aus, wie die Bestell-API von der Testumgebung in die Produktion bereitgestellt wird. Wählen Sie zwei falsche Aussagen zu Continuous Delivery und Continuous Deployment aus.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS-CodePipeline-Genehmigungen",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "title": "Delivery und Deployment",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

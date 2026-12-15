## fundamentals.cicd.checkpoint.delivery-deployment.v2
- locale: de
- revision: 2
- correct: B
- asset SHA: ef8dc61aefe77defd12d84c9fa6fb121c308deecbac5c0d05ffbc8c450204f5d
- question SHA: ef00d0c2c7f0082427d15dfe0d11006134f99fcc1d032ce873f239c180f80b89
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: target環境を変えても承認後のみdeploymentへ進める。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.delivery-deployment.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Continuous Delivery und Continuous Deployment unterscheiden",
  "prompt": "Das Betriebsteam hält geprüfte Änderungen in einem Zustand, in dem sie jederzeit freigegeben werden können, und übernimmt sie nur dann in die Produktionsumgebung, wenn der verantwortliche Agent sie genehmigt. Wählen Sie eine Option aus, die dieser Richtlinie entspricht.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-2",
  "sectionId": "delivery-deployment",
  "application": "recall",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Continuous Deployment",
      "explanation": "Bei diesem Verfahren werden Änderungen ohne menschliche Genehmigung automatisch bis in die Produktionsumgebung verteilt."
    },
    {
      "id": "B",
      "text": "Continuous Delivery",
      "explanation": "Dabei bleiben die Änderungen in einem Zustand, in dem sie jederzeit freigegeben werden können."
    },
    {
      "id": "C",
      "text": "Manueller Neuaufbau",
      "explanation": "Dies ist keine Definition eines verteilbaren Zustands."
    }
  ],
  "source": {
    "label": "AWS CodePipeline-Genehmigungen",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "learning": {
    "reason": "delivery bedeutet einen freigabebereiten Zustand.",
    "concept": "Continuous Delivery"
  }
}
```

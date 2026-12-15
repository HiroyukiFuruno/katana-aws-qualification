## fund-cicd-005
- locale: de
- revision: 4
- correct: B
- asset SHA: ef8dc61aefe77defd12d84c9fa6fb121c308deecbac5c0d05ffbc8c450204f5d
- question SHA: 72961d03a44e3252b9b03105284a816e6e1785acf012827726ef43cc99d4b55c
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: change scopeを変えてもapproval通知と判断記録を保持する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Automatisierte Tests überflüssig machen und nur aufgrund des Eindrucks des Genehmigenden fortfahren.",
      "explanation": "Eine manuelle Genehmigung ersetzt keine automatisierten Tests."
    },
    {
      "id": "B",
      "text": "Die Auswirkungen der Änderung, das Änderungsfenster und den Überwachungsplan prüfen und anschließend entscheiden, ob fortgefahren wird.",
      "explanation": "Eine manuelle Genehmigung kann als verantwortungsvoller Entscheidungspunkt vor der Bereitstellung verwendet werden."
    },
    {
      "id": "C",
      "text": "Nach der Genehmigung ein produktionsspezifisches Artefakt neu bauen.",
      "explanation": "Das ist nicht der Zweck einer Genehmigung, da dadurch ein Unterschied zum getesteten Artefakt entsteht."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cicd-005",
  "objectiveId": "cicd-2",
  "prompt": "Die für das Release verantwortliche Person stellt eine getestete Webanwendung aus der Testumgebung in der Produktion bereit. Wählen Sie eine geeignete Verwendung der manuellen Genehmigung aus.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS-CodePipeline-Genehmigungen",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "title": "Genehmigung vor der Produktion",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

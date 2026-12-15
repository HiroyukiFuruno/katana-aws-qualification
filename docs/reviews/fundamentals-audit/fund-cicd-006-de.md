## fund-cicd-006
- locale: de
- revision: 4
- correct: A,D
- asset SHA: ef8dc61aefe77defd12d84c9fa6fb121c308deecbac5c0d05ffbc8c450204f5d
- question SHA: fd8258dac500559f3772958a94c67b83de14eb72afaa6581ec94f1d47555f59c
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html|https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: pipeline actionを変えても各stageの入力/出力と失敗停止を検証する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Diese Methode ist Continuous Deployment und stellt Änderungen, die die festgelegten Quality Gates durchlaufen haben, automatisch bereit.",
      "explanation": "Eine Methode, die ohne menschliche Genehmigung automatisch bis in die Produktion bereitstellt, ist Continuous Deployment."
    },
    {
      "id": "B",
      "text": "Da es sich um Continuous Delivery handelt, wird immer ohne menschliche Genehmigung automatisch bis in die Produktion bereitgestellt.",
      "explanation": "Delivery bedeutet, dass sich die Version in einem bereitstellbaren Zustand befindet; es bedeutet nicht zwangsläufig eine automatische Bereitstellung in der Produktion."
    },
    {
      "id": "C",
      "text": "Da die automatische Bereitstellung ausgewählt wurde, wird ohne Aufzeichnung von Quality-Gate-Fehlern mit der nächsten Phase fortgefahren.",
      "explanation": "Auch bei einer automatischen Bereitstellung muss die nächste Phase angehalten werden, wenn das Quality Gate nicht erfüllt ist."
    },
    {
      "id": "D",
      "text": "Prüfen Sie anhand der Kennung, dass das in der Produktion bereitgestellte Artefakt dasselbe ist wie das in der Validierungsumgebung getestete Artefakt.",
      "explanation": "Unabhängig von der Bereitstellungsmethode lassen sich das getestete und das bereitgestellte Artefakt nachverfolgen."
    },
    {
      "id": "E",
      "text": "Erstellen Sie für jede Umgebungsabweichung ein Produktionsartefakt neu und stellen Sie es anschließend automatisch bereit.",
      "explanation": "Durch das Neuerstellen entsteht ein Unterschied zum getesteten Artefakt."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-006",
  "objectiveId": "cicd-2",
  "prompt": "Das Zahlungsteam stellt getestete Artefakte ohne menschliche Genehmigung automatisch bis in die Produktion bereit. Wählen Sie gemäß dem Text zwei richtige Maßnahmen aus.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline concepts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Auswahl einer Bereitstellungsmethode",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

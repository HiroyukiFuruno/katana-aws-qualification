## fund-cicd-010
- locale: de
- revision: 4
- correct: B
- asset SHA: ef8dc61aefe77defd12d84c9fa6fb121c308deecbac5c0d05ffbc8c450204f5d
- question SHA: 95b0cd2fa4740c77c30fca3da64bc5a0ef3eac68f4e0d1f2bd4e6c7bb6388972
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: pipeline構成を変えてもexecution履歴とstage状態を追跡する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Es ist ein Stoppunkt, der allein aufgrund der Ausführung des Tests unabhängig vom Ergebnis den Übergang zur nächsten Phase erlaubt.",
      "explanation": "Ein Quality Gate bewertet, ob das Ergebnis definierte Bedingungen erfüllt, und nicht lediglich, ob der Test ausgeführt wurde."
    },
    {
      "id": "B",
      "text": "Es ist ein Stoppunkt, der verhindert, dass Artefakte, die die festgelegten Tests und Bestehenskriterien nicht erfüllen, in die nächste Umgebung bereitgestellt werden.",
      "explanation": "Dies ist die richtige Aufgabe eines Quality Gates."
    },
    {
      "id": "C",
      "text": "Es ist ein Mechanismus, der bei Nichterfüllung der Anforderungen den Schwellenwert spontan senkt, um den geplanten Zeitpunkt einzuhalten.",
      "explanation": "Wenn die Anforderungen nicht erfüllt sind, nimmt das unbegründete Senken der Bedingungen einem Quality Gate seine Bedeutung."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cicd-010",
  "objectiveId": "cicd-4",
  "prompt": "Der Release-Verantwortliche entscheidet anhand der Ergebnisse der Testumgebung, ob in die Produktion bereitgestellt wird. Wählen Sie eine richtige Beschreibung eines Quality Gates aus.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline-Phasen",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "Stoppbedingungen eines Quality Gates",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

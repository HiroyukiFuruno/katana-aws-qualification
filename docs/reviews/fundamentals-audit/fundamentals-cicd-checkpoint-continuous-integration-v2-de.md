## fundamentals.cicd.checkpoint.continuous-integration.v2
- locale: de
- revision: 2
- correct: A
- asset SHA: ef8dc61aefe77defd12d84c9fa6fb121c308deecbac5c0d05ffbc8c450204f5d
- question SHA: de340d455c5e39a8c6b9d6e01acbb689d6ad98b0e7cdb937e416a92d08af47d8
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: source変更頻度を変えても統合後の自動build/testを継続する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.continuous-integration.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Kleine Änderungen integrieren und sofort testen",
  "prompt": "Unmittelbar nachdem das Entwicklungsteam eine Änderung registriert hat, schlagen die automatisierten Tests der Bestell-API fehl. Wählen Sie eine Maßnahme aus, die im Rahmen der kontinuierlichen Integration ergriffen werden sollte.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-1",
  "sectionId": "continuous-integration",
  "application": "recall",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Die Verteilung an die nächste Umgebung stoppen und die gleichen Tests nach der Fehlerbehebung erneut ausführen",
      "explanation": "Den Fehler frühzeitig stoppen und die Korrektur überprüfen."
    },
    {
      "id": "B",
      "text": "Den Fehler ignorieren und in die Produktionsumgebung verteilen",
      "explanation": "Dies widerspricht dem Zweck der CI."
    },
    {
      "id": "C",
      "text": "Die Tests löschen",
      "explanation": "Fehler können nicht mehr erkannt werden."
    }
  ],
  "source": {
    "label": "AWS CodePipeline-Konzepte",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "learning": {
    "reason": "Ein CI-Fehler stoppt die nachfolgenden Phasen.",
    "concept": "CI"
  }
}
```

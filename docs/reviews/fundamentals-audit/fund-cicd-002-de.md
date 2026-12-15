## fund-cicd-002
- locale: de
- revision: 4
- correct: C
- asset SHA: ef8dc61aefe77defd12d84c9fa6fb121c308deecbac5c0d05ffbc8c450204f5d
- question SHA: 3a5b9c3e371508342a4ac20d524bdb099ddb9c3828fb31a1db7eb7320a65518c
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html|https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_dev_integ_test_val_chg.html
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
- condition-change: 条件変更: triggerを変えてもsource versionとpipeline executionを追跡し、手動コピーを前提にしない。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Für jeden kleinen Commit denselben Build und dieselben Tests ausführen.",
      "explanation": "Je kürzer der Abstand zwischen einer Änderung und den Prüfergebnissen ist, desto leichter lässt sich die Ursache zurückverfolgen."
    },
    {
      "id": "B",
      "text": "Bei einem Fehler die Protokolle, Eingaben und Änderungen prüfen und nach der Korrektur dieselben Prüfungen erneut ausführen.",
      "explanation": "Das ist der richtige Ansatz: Den Fehler nicht an spätere Phasen weitergeben und ihn unter denselben Bedingungen überprüfen."
    },
    {
      "id": "C",
      "text": "Fehlerprotokolle nicht aufbewahren, Änderungen aus mehreren Wochen zusammenfassen und sie anschließend manuell prüfen.",
      "explanation": "Das ist falsch. Die Unterschiede werden größer und die Grundlage für die Korrektur geht verloren, sodass sich die Ursache nicht eingrenzen lässt."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cicd-002",
  "objectiveId": "cicd-1",
  "prompt": "Das Entwicklungsteam, das die Bestell-API geändert hat, möchte die Ursache eines Fehlers während der Integration eingrenzen. Wählen Sie einen falschen Ansatz aus.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Konzepte von AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Die Ursache von Integrationsfehlern zurückverfolgen",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

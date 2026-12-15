## fund-cicd-001
- locale: de
- revision: 4
- correct: A
- asset SHA: ef8dc61aefe77defd12d84c9fa6fb121c308deecbac5c0d05ffbc8c450204f5d
- question SHA: 3d9c455abc01fcb03bef1166d9b89d0bb2176491a37cff6e1726363db0baf6bf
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
- condition-change: 条件変更: source/build/test actionを変えてもpipeline stageの順序と自動実行責務を分ける。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Commits integrieren und Builds sowie Tests automatisch ausführen, um Änderungen schnell zu prüfen.",
      "explanation": "CI verwendet Commits als Ausgangspunkt für Builds und Tests und erkennt Fehler frühzeitig."
    },
    {
      "id": "B",
      "text": "Wenn CI erfolgreich ist, ist die Sicherheit der Produktionsumgebung bedingungslos gewährleistet.",
      "explanation": "Ein erfolgreicher CI-Lauf bedeutet, dass die festgelegten Prüfungen erfolgreich waren; er garantiert nicht, dass alle Produktionsrisiken ausgeschlossen sind."
    },
    {
      "id": "C",
      "text": "Nur den erfolgreichen Build prüfen und Tests erst nach der Bereitstellung in der Produktionsumgebung ausführen.",
      "explanation": "Bei CI müssen Builds und Tests ausgeführt werden, damit Fehler nicht an spätere Phasen weitergegeben werden."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cicd-001",
  "objectiveId": "cicd-1",
  "prompt": "Das Entwicklungsteam möchte Änderungen unmittelbar nach dem Eingang eines Commits für die Bestell-API schnell prüfen. Wählen Sie eine richtige Beschreibung der kontinuierlichen Integration (CI) aus.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "correct",
  "source": {
    "label": "Konzepte von AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Die Rolle von CI",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

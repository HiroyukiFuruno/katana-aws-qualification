## fund-cicd-009
- locale: de
- revision: 4
- correct: B,E
- asset SHA: ef8dc61aefe77defd12d84c9fa6fb121c308deecbac5c0d05ffbc8c450204f5d
- question SHA: 3d00c591758ec18b3668e357286ed00f1ca8db68760b7319481a93efca6c68f9
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html|https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html|https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: promotion環境を変えてもartifact integrityと承認境界を維持する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Die URL für jede Umgebung einbetten und das Produktionsartefakt neu erstellen.",
      "explanation": "Durch das erneute Erstellen entsteht ein Unterschied zum getesteten Artefakt."
    },
    {
      "id": "B",
      "text": "Die Ziel-URL als externe Konfiguration bereitstellen und den in der Testumgebung geprüften Digest in der nächsten Umgebung bereitstellen.",
      "explanation": "So lassen sich Umgebungsunterschiede ohne erneutes Erstellen des Artefakts behandeln, während getestetes und bereitgestelltes Artefakt identisch bleiben."
    },
    {
      "id": "C",
      "text": "Die Produktionszieladresse jedes Mal manuell von einem Verantwortlichen ändern lassen, ohne einen Datensatz zu hinterlassen.",
      "explanation": "Dadurch gehen Reproduzierbarkeit und Auditierbarkeit verloren."
    },
    {
      "id": "D",
      "text": "Bei Verwendung des Tags „latest“ muss das getestete Artefakt nicht identifiziert werden.",
      "explanation": "Mit dem Tag „latest“ allein lässt sich das tatsächlich bereitgestellte Artefakt nicht festlegen."
    },
    {
      "id": "E",
      "text": "Quell-Commit, Artefakt-Digest und Testergebnisse miteinander verknüpft speichern.",
      "explanation": "Dies ist die richtige Maßnahme, weil sich Änderungen, Artefakt und Tests dadurch nachverfolgen lassen."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-cicd-009",
  "objectiveId": "cicd-3",
  "prompt": "Sie stellen einen Webdienst, dessen Ziel-URL sich zwischen Test- und Produktionsumgebung unterscheidet, unverändert als dasselbe Artefakt in der nächsten Umgebung bereit. Wählen Sie zwei richtige Maßnahmen aus.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline-Artefakte",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "Umgebungsunterschiede und Promotion",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

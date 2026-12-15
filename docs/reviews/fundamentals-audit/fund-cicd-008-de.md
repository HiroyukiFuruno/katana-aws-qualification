## fund-cicd-008
- locale: de
- revision: 4
- correct: A,D
- asset SHA: ef8dc61aefe77defd12d84c9fa6fb121c308deecbac5c0d05ffbc8c450204f5d
- question SHA: 265a823ddd666ce45d63945f0b7c0e540822d3c3fb6b28294dd28fdf8c711708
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
- condition-change: 条件変更: build出力を変えてもartifactの生成/受け渡しを明示し、手動再作成に依存しない。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Nur die Erinnerung des Release-Verantwortlichen als Nachweis für die Zuordnung zwischen Artefakten und Tests verwenden.",
      "explanation": "Das ist falsch. Es handelt sich nicht um einen reproduzierbaren Nachweis."
    },
    {
      "id": "B",
      "text": "Den Quell-Commit, die Artefaktversion oder den Digest sowie die Testergebnisse speichern.",
      "explanation": "Dies ist die richtige Maßnahme, um Änderung, bereitgestelltes Artefakt und Testergebnisse zu verknüpfen."
    },
    {
      "id": "C",
      "text": "Den in der Validierungsumgebung getesteten Digest auch für die Produktionsbereitstellung verwenden.",
      "explanation": "Dies ist die richtige Maßnahme, um getestetes und bereitgestelltes Artefakt identisch zu halten."
    },
    {
      "id": "D",
      "text": "Ein für die Produktion neu erstelltes Artefakt als identisch mit dem getesteten Artefakt erfassen.",
      "explanation": "Das ist falsch. Das neu erstellte Artefakt kann sich vom getesteten Artefakt unterscheiden."
    },
    {
      "id": "E",
      "text": "Umgebungsspezifische Verbindungsziele als externe Konfiguration bereitstellen und das Artefakt selbst nicht ändern.",
      "explanation": "Dies ist die richtige Maßnahme, um Umgebungsunterschiede bei Beibehaltung desselben Artefakts zu behandeln."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-008",
  "objectiveId": "cicd-3",
  "prompt": "Ein Auditor überprüft die Zuordnung zwischen den in der Produktion bereitgestellten Artefakten und den Tests. Wählen Sie zwei falsche Maßnahmen aus.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS-CodePipeline-Artefakte",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "Nachverfolgung von Produktionsartefakten",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

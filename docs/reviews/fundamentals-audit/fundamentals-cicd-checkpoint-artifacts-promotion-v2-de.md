## fundamentals.cicd.checkpoint.artifacts-promotion.v2
- locale: de
- revision: 2
- correct: C
- asset SHA: ef8dc61aefe77defd12d84c9fa6fb121c308deecbac5c0d05ffbc8c450204f5d
- question SHA: 6d49ea4cb38e3da515df7bceb455d4dc78190ffebb95ae9241257c55f5589434
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: artifactを変えても同じ検証済み成果物をpromotionする。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.artifacts-promotion.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Geprüfte Artefakte unverändert in die Produktion liefern",
  "prompt": "Ein Release-Verantwortlicher stellt das Verteilungsartefakt einer Bestell-API, das die Tests in der Validierungsumgebung bestanden hat, in der Produktion bereit. Wählen Sie eine Möglichkeit aus, das geprüfte Artefakt in der Produktion zu verwenden.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-3",
  "sectionId": "artifacts-promotion",
  "application": "recall",
  "correct": [
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "In der Produktion neu erstellen",
      "explanation": "Dadurch können Unterschiede zum getesteten Artefakt entstehen."
    },
    {
      "id": "B",
      "text": "Nur auf das Tag „latest“ verweisen",
      "explanation": "Das tatsächlich verwendete Artefakt lässt sich nicht festlegen."
    },
    {
      "id": "C",
      "text": "Das Artefakt mit demselben Digest oder derselben Version an die nächste Umgebung verteilen",
      "explanation": "Dadurch sind das getestete und das verteilte Artefakt identisch."
    }
  ],
  "source": {
    "label": "AWS CodePipeline-Artefakte",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "learning": {
    "reason": "Dasselbe Artefakt zwischen Umgebungen höherstufen.",
    "concept": "Höherstufung"
  }
}
```

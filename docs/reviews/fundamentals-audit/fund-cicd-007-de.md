## fund-cicd-007
- locale: de
- revision: 4
- correct: C
- asset SHA: ef8dc61aefe77defd12d84c9fa6fb121c308deecbac5c0d05ffbc8c450204f5d
- question SHA: 37fb5697877bbfc1e28dbde6490e3607c053a2e0921092ffccec56a3597d33a9
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html|https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html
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
- condition-change: 条件変更: artifact形式を変えてもstage間で同一成果物を追跡可能にする。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Ein Artefakt ist eine bereitstellbare Einheit, beispielsweise ein durch einen Build erzeugtes Paket oder Container-Image.",
      "explanation": "Dies ist die im Text beschriebene korrekte Definition eines Artefakts."
    },
    {
      "id": "B",
      "text": "Wenn ein Artefakt anhand seines Digest oder seiner Version identifiziert wird, kann das bereitgestellte Artefakt nachverfolgt werden.",
      "explanation": "Eine Version oder ein Digest ist ein korrekter Bezeichner zur Bestimmung eines Artefakts."
    },
    {
      "id": "C",
      "text": "Auch wenn Artefakte für jede Umgebung neu erstellt werden, sind das getestete und das bereitgestellte Artefakt immer identisch, solange der Quell-Commit gleich ist.",
      "explanation": "Das ist falsch. Durch einen Neuaufbau können sich das getestete Artefakt und das in der Produktion bereitgestellte Artefakt unterscheiden."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cicd-007",
  "objectiveId": "cicd-3",
  "prompt": "Der Release-Verantwortliche stellt ein in der Validierungsumgebung geprüftes Container-Image in der Produktion bereit. Wählen Sie eine falsche Aussage zu Artefakten aus.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS-CodePipeline-Artefakte",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "Nachverfolgung von Artefakten",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

## fund-cicd-007
- locale: it
- revision: 4
- correct: C
- asset SHA: 4d49834ed81d933cbb5b3be003fad2261b9299f57bccd6b71d73d1d9c4f37e53
- question SHA: f55fe1d71ba019c99970aa707c332030358d4bb18b778d81527bc06778b19956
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Un artefatto è un’unità distribuibile, ad esempio un pacchetto o un’immagine del container generata da una build.",
      "explanation": "Questa è la definizione corretta di artefatto descritta nel testo."
    },
    {
      "id": "B",
      "text": "Identificando un artefatto tramite il digest o la versione, è possibile tracciare l’artefatto distribuito.",
      "explanation": "Una versione o un digest è un identificatore corretto per specificare un artefatto."
    },
    {
      "id": "C",
      "text": "Anche se gli artefatti vengono ricostruiti per ogni ambiente, l’artefatto verificato e quello distribuito sono sempre identici se il commit di origine è lo stesso.",
      "explanation": "È errato. La ricostruzione può fare sì che l’artefatto verificato e quello distribuito in produzione siano diversi."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cicd-007",
  "objectiveId": "cicd-3",
  "prompt": "Il responsabile del rilascio distribuisce in produzione un’immagine del container verificata nell’ambiente di validazione. Seleziona un’affermazione errata sugli artefatti.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Artefatti di AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "Come tracciare gli artefatti",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

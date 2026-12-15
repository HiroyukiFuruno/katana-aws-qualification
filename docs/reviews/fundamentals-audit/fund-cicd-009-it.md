## fund-cicd-009
- locale: it
- revision: 4
- correct: B,E
- asset SHA: 4d49834ed81d933cbb5b3be003fad2261b9299f57bccd6b71d73d1d9c4f37e53
- question SHA: b51e2f4a96457b0127b6ba7067a565beb2916673f787c51396f756fd696cb438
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Incorporare l’URL di ogni ambiente e ricostruire l’artefatto di produzione.",
      "explanation": "La ricostruzione crea una differenza rispetto all’artefatto testato."
    },
    {
      "id": "B",
      "text": "Fornire l’URL di destinazione come configurazione esterna e distribuire nell’ambiente successivo il digest testato nell’ambiente di test.",
      "explanation": "In questo modo si gestiscono le differenze tra ambienti senza ricreare l’artefatto e si mantengono uguali l’oggetto testato e quello distribuito."
    },
    {
      "id": "C",
      "text": "Fare modificare manualmente la destinazione di produzione da un responsabile ogni volta, senza conservare alcun registro.",
      "explanation": "Questo compromette la riproducibilità e l’auditabilità."
    },
    {
      "id": "D",
      "text": "Usare il tag “latest” significa che non è necessario identificare l’artefatto testato.",
      "explanation": "Il solo tag “latest” non consente di fissare l’artefatto effettivamente distribuito."
    },
    {
      "id": "E",
      "text": "Associare e salvare il commit di origine, il digest dell’artefatto e i risultati dei test.",
      "explanation": "È l’azione corretta perché consente di tracciare la modifica, l’artefatto e i test."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-cicd-009",
  "objectiveId": "cicd-3",
  "prompt": "Distribuisci nell’ambiente successivo un servizio Web il cui URL di destinazione differisce tra gli ambienti di test e di produzione, mantenendo lo stesso artefatto. Seleziona due azioni corrette.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "correct",
  "source": {
    "label": "Artefatti di AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "Differenze tra ambienti e promozione",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

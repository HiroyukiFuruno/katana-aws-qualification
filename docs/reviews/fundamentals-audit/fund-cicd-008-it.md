## fund-cicd-008
- locale: it
- revision: 4
- correct: A,D
- asset SHA: 4d49834ed81d933cbb5b3be003fad2261b9299f57bccd6b71d73d1d9c4f37e53
- question SHA: b8ade0038edc13473814533de994b31dfb2a503a6fc8a7e85c67c934841763dc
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Usare solo la memoria del responsabile del rilascio come prova della corrispondenza tra artefatti e test.",
      "explanation": "È errato. Non è una prova riproducibile."
    },
    {
      "id": "B",
      "text": "Salvare il commit di origine, la versione o il digest dell’artefatto e i risultati dei test.",
      "explanation": "È l’azione corretta per associare la modifica, l’artefatto distribuito e i risultati dei test."
    },
    {
      "id": "C",
      "text": "Usare anche per la distribuzione in produzione il digest verificato nell’ambiente di validazione.",
      "explanation": "È l’azione corretta per mantenere identici l’artefatto verificato e quello distribuito."
    },
    {
      "id": "D",
      "text": "Registrare un artefatto ricostruito per la produzione come se fosse uguale all’artefatto verificato.",
      "explanation": "È errato. L’artefatto ricostruito può essere diverso dall’artefatto verificato."
    },
    {
      "id": "E",
      "text": "Fornire le destinazioni di connessione specifiche dell’ambiente come configurazione esterna e non modificare l’artefatto stesso.",
      "explanation": "È l’azione corretta per gestire le differenze ambientali mantenendo lo stesso artefatto."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-008",
  "objectiveId": "cicd-3",
  "prompt": "Un auditor verifica la corrispondenza tra gli artefatti distribuiti in produzione e i test. Seleziona due azioni errate.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Artefatti di AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "Tracciamento degli artefatti di produzione",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

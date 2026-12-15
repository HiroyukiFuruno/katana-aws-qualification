## fund-cicd-003
- locale: it
- revision: 4
- correct: B,D
- asset SHA: 4d49834ed81d933cbb5b3be003fad2261b9299f57bccd6b71d73d1d9c4f37e53
- question SHA: 67c5dafda3569b2bb4899d835afbcf7094aec3f055c2e261a6a77bfbfe160756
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
- condition-change: 条件変更: approvalやrollback条件を変えてもproduction promotion前の品質/承認境界を維持する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Poiché la CI ha avuto esito positivo, distribuire in produzione senza verificare il piano di monitoraggio o il successivo gate di qualità.",
      "explanation": "Il solo esito positivo della CI non garantisce la sicurezza in produzione; è necessario valutare le condizioni della distribuzione successiva."
    },
    {
      "id": "B",
      "text": "Valutare il gate di qualità successivo e le condizioni di distribuzione per la soluzione candidata che ha superato i controlli definiti.",
      "explanation": "I risultati della CI sono evidenze dei test utilizzate per le decisioni successive."
    },
    {
      "id": "C",
      "text": "Scartare i risultati dei test e ricompilare manualmente dallo stesso codice sorgente per la produzione.",
      "explanation": "In questo modo si perde la corrispondenza con i risultati dei test e l’artefatto da distribuire potrebbe cambiare."
    },
    {
      "id": "D",
      "text": "Non far avanzare i controlli non riusciti alle fasi successive; esaminare i log e le modifiche, correggere il problema e ripetere i controlli.",
      "explanation": "In questo modo gli errori vengono bloccati precocemente e la correzione viene verificata con gli stessi controlli."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cicd-003",
  "objectiveId": "cicd-1",
  "prompt": "Il responsabile del rilascio utilizza i risultati della CI dell’API degli ordini per decidere se distribuirla nell’ambiente successivo. Scegli due azioni appropriate.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "correct",
  "source": {
    "label": "Concetti di AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Utilizzo dei risultati della CI",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

## fund-cicd-002
- locale: it
- revision: 4
- correct: C
- asset SHA: 4d49834ed81d933cbb5b3be003fad2261b9299f57bccd6b71d73d1d9c4f37e53
- question SHA: b86148d706f0328c43b99c25cec0e078c7178d9f9dc57d0440277871780a0375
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Eseguire la stessa build e gli stessi test per ogni commit di piccole dimensioni.",
      "explanation": "Quanto più breve è la distanza tra una modifica e i risultati dei controlli, tanto più facile è tracciarne la causa."
    },
    {
      "id": "B",
      "text": "In caso di errore, controllare i log, gli input e le modifiche, quindi rieseguire gli stessi controlli dopo la correzione.",
      "explanation": "Questo è l’approccio corretto: non trasferire l’errore alle fasi successive e verificarlo nelle stesse condizioni."
    },
    {
      "id": "C",
      "text": "Non conservare i log degli errori, raggruppare le modifiche di diverse settimane e controllarle manualmente in seguito.",
      "explanation": "Questo è errato. Le differenze diventano più ampie e si perde la base per la correzione, quindi non è possibile circoscrivere la causa."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cicd-002",
  "objectiveId": "cicd-1",
  "prompt": "Il team di sviluppo che ha modificato l’API degli ordini vuole circoscrivere la causa di un errore durante l’integrazione. Scegli un approccio errato.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Concetti di AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Tracciare la causa degli errori di integrazione",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

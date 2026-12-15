## fund-cicd-001
- locale: it
- revision: 4
- correct: A
- asset SHA: 4d49834ed81d933cbb5b3be003fad2261b9299f57bccd6b71d73d1d9c4f37e53
- question SHA: 5204635d65f32292f593be268775335b6793b9f8ce559362b90a3b92aec8f404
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Integrare i commit ed eseguire automaticamente build e test per esaminare rapidamente le modifiche.",
      "explanation": "La CI usa i commit come punto di partenza per eseguire build e test e rileva gli errori in una fase iniziale."
    },
    {
      "id": "B",
      "text": "Se la CI ha esito positivo, la sicurezza della produzione è garantita senza condizioni.",
      "explanation": "Il successo della CI significa che i controlli definiti hanno avuto esito positivo; non garantisce l’assenza di tutti i rischi in produzione."
    },
    {
      "id": "C",
      "text": "Verificare solo che la build abbia esito positivo ed eseguire i test dopo la distribuzione in produzione.",
      "explanation": "La CI richiede l’esecuzione di build e test affinché gli errori non vengano trasferiti alle fasi successive."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cicd-001",
  "objectiveId": "cicd-1",
  "prompt": "Il team di sviluppo vuole esaminare rapidamente le modifiche subito dopo aver ricevuto un commit per l’API degli ordini. Scegli una descrizione corretta dell’integrazione continua (CI).",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "correct",
  "source": {
    "label": "Concetti di AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Il ruolo della CI",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

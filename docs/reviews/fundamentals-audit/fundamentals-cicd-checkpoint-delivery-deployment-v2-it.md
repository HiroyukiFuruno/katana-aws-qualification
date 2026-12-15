## fundamentals.cicd.checkpoint.delivery-deployment.v2
- locale: it
- revision: 2
- correct: B
- asset SHA: 4d49834ed81d933cbb5b3be003fad2261b9299f57bccd6b71d73d1d9c4f37e53
- question SHA: beca1b6f14e5d3c5e7d96e81fb81b3b5d18ccc926d2e7331d00bc02e03408ffb
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: target環境を変えても承認後のみdeploymentへ進める。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.delivery-deployment.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Distinguere la distribuzione continua dal deployment continuo",
  "prompt": "Il team operativo mantiene le modifiche testate in uno stato in cui possono essere rilasciate in qualsiasi momento e le applica all’ambiente di produzione solo quando la persona responsabile le approva. Seleziona un’opzione coerente con questa policy.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-2",
  "sectionId": "delivery-deployment",
  "application": "recall",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Deployment continuo",
      "explanation": "Questo metodo distribuisce automaticamente le modifiche fino all’ambiente di produzione senza approvazione umana."
    },
    {
      "id": "B",
      "text": "Distribuzione continua",
      "explanation": "Mantiene le modifiche in uno stato in cui possono essere rilasciate in qualsiasi momento."
    },
    {
      "id": "C",
      "text": "Ricostruzione manuale",
      "explanation": "Questa non è una definizione di uno stato distribuibile."
    }
  ],
  "source": {
    "label": "Approvazioni di AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "learning": {
    "reason": "delivery indica uno stato pronto per il rilascio.",
    "concept": "Distribuzione continua"
  }
}
```

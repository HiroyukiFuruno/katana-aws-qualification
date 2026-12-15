## fundamentals.cicd.checkpoint.quality-gates.v2
- locale: it
- revision: 2
- correct: A
- asset SHA: 4d49834ed81d933cbb5b3be003fad2261b9299f57bccd6b71d73d1d9c4f37e53
- question SHA: 6f16bd470203cc6382a9cdd8382c307983caac4fa6e34d1faea3c79407be2203
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: gate条件を変えても失敗を無視せずpipelineを停止/記録する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.quality-gates.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Definire le condizioni per passare alla fase successiva",
  "prompt": "Il responsabile del rilascio ha confermato che i test obbligatori nell'ambiente di convalida non hanno soddisfatto i criteri di superamento. Seleziona un'azione da intraprendere successivamente.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-4",
  "sectionId": "quality-gates",
  "application": "judgment",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Interrompi la distribuzione nell'ambiente successivo, mantieni la versione funzionante e analizza la causa.",
      "explanation": "Un quality gate è una condizione di arresto che impedisce agli artefatti che non soddisfano i requisiti di passare alle fasi successive."
    },
    {
      "id": "B",
      "text": "Continua la distribuzione in produzione perché è arrivato l'orario previsto.",
      "explanation": "In questo modo si ignorano le condizioni non soddisfatte."
    },
    {
      "id": "C",
      "text": "Riduci i criteri senza conservare una traccia di audit.",
      "explanation": "Non è un'operazione riproducibile."
    }
  ],
  "source": {
    "label": "AWS CodePipeline stages",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "learning": {
    "reason": "Se il quality gate non viene soddisfatto, interrompi l'operazione e analizza la causa.",
    "concept": "Quality gate"
  }
}
```

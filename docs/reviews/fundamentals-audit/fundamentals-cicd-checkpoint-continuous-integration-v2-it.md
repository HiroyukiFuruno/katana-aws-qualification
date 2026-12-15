## fundamentals.cicd.checkpoint.continuous-integration.v2
- locale: it
- revision: 2
- correct: A
- asset SHA: 4d49834ed81d933cbb5b3be003fad2261b9299f57bccd6b71d73d1d9c4f37e53
- question SHA: fb6b3eece5f5c5a4722a22543cfc36903d62232947746749090864ad5db3a59d
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: source変更頻度を変えても統合後の自動build/testを継続する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.continuous-integration.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Integrare piccole modifiche e testarle subito",
  "prompt": "Subito dopo che il team di sviluppo registra una modifica, i test automatizzati dell’API degli ordini hanno esito negativo. Seleziona un’azione da intraprendere nell’ambito del processo di integrazione continua.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-1",
  "sectionId": "continuous-integration",
  "application": "recall",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Arrestare la distribuzione all’ambiente successivo ed eseguire nuovamente gli stessi test dopo la correzione",
      "explanation": "Arrestare tempestivamente il processo in caso di errore e convalidare la correzione."
    },
    {
      "id": "B",
      "text": "Ignorare l’errore e distribuire in produzione",
      "explanation": "Questo contraddice lo scopo della CI."
    },
    {
      "id": "C",
      "text": "Eliminare i test",
      "explanation": "Non sarà più possibile rilevare i difetti."
    }
  ],
  "source": {
    "label": "Concetti di AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "learning": {
    "reason": "Un errore della CI arresta le fasi successive.",
    "concept": "CI"
  }
}
```

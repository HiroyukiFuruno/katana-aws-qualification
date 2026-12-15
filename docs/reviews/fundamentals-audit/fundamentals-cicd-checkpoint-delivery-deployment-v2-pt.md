## fundamentals.cicd.checkpoint.delivery-deployment.v2
- locale: pt
- revision: 2
- correct: B
- asset SHA: 937fc1a4aa464b3da5c14ddbca14ceeb44596a9fb70bc818ddf601f7086b290a
- question SHA: b70d64391e54d42b854912621342e1dbe7480029841442d6b7a6a66ce5385af6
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.delivery-deployment.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Distinguir entrega contínua de implantação contínua",
  "prompt": "A equipe de operações mantém as alterações testadas em um estado em que podem ser liberadas a qualquer momento e as aplica à produção somente quando a pessoa responsável as aprova. Selecione uma opção que corresponda a esta política.",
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
      "text": "Implantação contínua",
      "explanation": "Esse método distribui automaticamente as alterações para a produção sem aprovação humana."
    },
    {
      "id": "B",
      "text": "Entrega contínua",
      "explanation": "Mantém as alterações em um estado em que podem ser liberadas a qualquer momento."
    },
    {
      "id": "C",
      "text": "Reconstrução manual",
      "explanation": "Isso não é uma definição de estado pronto para distribuição."
    }
  ],
  "source": {
    "label": "Aprovações do AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "learning": {
    "reason": "delivery significa um estado pronto para liberação.",
    "concept": "Entrega contínua"
  }
}
```

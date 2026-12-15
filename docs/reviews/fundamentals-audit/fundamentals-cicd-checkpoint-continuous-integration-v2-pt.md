## fundamentals.cicd.checkpoint.continuous-integration.v2
- locale: pt
- revision: 2
- correct: A
- asset SHA: 937fc1a4aa464b3da5c14ddbca14ceeb44596a9fb70bc818ddf601f7086b290a
- question SHA: 99527ca0e80f56e10631624d9173e9230756a31ec32fd6f64c640298732b136f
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.continuous-integration.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Integrar pequenas alterações e testar imediatamente",
  "prompt": "Logo após a equipe de desenvolvimento registrar uma alteração, os testes automatizados da API de pedidos falham. Selecione uma ação que deve ser tomada como parte do processo de integração contínua.",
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
      "text": "Interromper a distribuição para o próximo ambiente e executar novamente os mesmos testes após corrigir o problema",
      "explanation": "Interromper a falha antecipadamente e validar a correção."
    },
    {
      "id": "B",
      "text": "Ignorar a falha e distribuir para a produção",
      "explanation": "Isso é contrário ao objetivo da CI."
    },
    {
      "id": "C",
      "text": "Excluir os testes",
      "explanation": "Os defeitos não poderão mais ser detectados."
    }
  ],
  "source": {
    "label": "Conceitos do AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "learning": {
    "reason": "Uma falha de CI interrompe as etapas subsequentes.",
    "concept": "CI"
  }
}
```

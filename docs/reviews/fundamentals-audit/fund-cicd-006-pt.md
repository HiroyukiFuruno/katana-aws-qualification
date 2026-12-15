## fund-cicd-006
- locale: pt
- revision: 4
- correct: A,D
- asset SHA: 937fc1a4aa464b3da5c14ddbca14ceeb44596a9fb70bc818ddf601f7086b290a
- question SHA: eea7e5e1c126841e1e424160c26a34f60e2520a1a0a1cf6368ab06a0fdb04616
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html|https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html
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
- condition-change: 条件変更: pipeline actionを変えても各stageの入力/出力と失敗停止を検証する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Esse método é implantação contínua e implanta automaticamente as alterações que passaram pelos quality gates definidos.",
      "explanation": "Um método que implanta automaticamente até a produção sem aprovação humana é a implantação contínua."
    },
    {
      "id": "B",
      "text": "Como é entrega contínua, ela sempre é implantada automaticamente até a produção sem aprovação humana.",
      "explanation": "Entrega significa que a versão está em estado liberável; isso não significa necessariamente implantação automática na produção."
    },
    {
      "id": "C",
      "text": "Como a implantação automática foi escolhida, avance para a próxima etapa sem registrar falhas do quality gate.",
      "explanation": "Mesmo com implantação automática, é necessário interromper a próxima etapa quando o quality gate não for atendido."
    },
    {
      "id": "D",
      "text": "Verifique pelo identificador se o artefato implantado na produção é o mesmo artefato testado no ambiente de validação.",
      "explanation": "Independentemente do método de implantação, é possível rastrear o artefato testado e o artefato implantado."
    },
    {
      "id": "E",
      "text": "Reconstrua um artefato para produção para cada diferença de ambiente e depois implante-o automaticamente.",
      "explanation": "Reconstruir cria uma diferença em relação ao artefato testado."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-006",
  "objectiveId": "cicd-2",
  "prompt": "A equipe de pagamentos implanta automaticamente artefatos testados até a produção, sem aprovação humana. Selecione duas ações corretas de acordo com o texto.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline concepts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Escolha do método de implantação",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

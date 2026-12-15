## fund-cicd-004
- locale: pt
- revision: 4
- correct: B,E
- asset SHA: 937fc1a4aa464b3da5c14ddbca14ceeb44596a9fb70bc818ddf601f7086b290a
- question SHA: 0c860522e8e3aef8c28dc0bdb7107e0e7b34b81d8631c8cff8d2ce4b091c8c4b
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html|https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_dev_integ_test_val_chg.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: 承認者や環境を変えてもmanual approvalを必要箇所へ限定し、無条件自動昇格にしない。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "A entrega contínua mantém as alterações testadas em um estado no qual podem ser liberadas a qualquer momento.",
      "explanation": "Esta é a descrição correta de delivery."
    },
    {
      "id": "B",
      "text": "A entrega contínua é um método que sempre faz a implantação automática até a produção sem aprovação humana.",
      "explanation": "Isso está incorreto. A implantação automática até a produção sem aprovação humana é a implantação contínua."
    },
    {
      "id": "C",
      "text": "A implantação contínua é um método que implanta automaticamente até a produção as alterações que passaram pelos gates de qualidade definidos.",
      "explanation": "Esta é a descrição correta de deployment."
    },
    {
      "id": "D",
      "text": "A aprovação manual não substitui os testes; ela pode ser um ponto de decisão para verificar o impacto e o monitoramento.",
      "explanation": "Esta descrição está de acordo com o papel da aprovação apresentado no enunciado."
    },
    {
      "id": "E",
      "text": "Se a aprovação manual for configurada, não será necessário executar compilações e testes.",
      "explanation": "Isso está incorreto. A aprovação não substitui as verificações automatizadas."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-cicd-004",
  "objectiveId": "cicd-2",
  "prompt": "A pessoa responsável pela versão escolhe como implantar a API de pedidos do ambiente de validação para a produção. Escolha duas afirmações incorretas sobre entrega contínua e implantação contínua.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Aprovações do AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "title": "delivery e deployment",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

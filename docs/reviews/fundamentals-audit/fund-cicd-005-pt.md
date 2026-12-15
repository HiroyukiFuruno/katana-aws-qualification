## fund-cicd-005
- locale: pt
- revision: 4
- correct: B
- asset SHA: 937fc1a4aa464b3da5c14ddbca14ceeb44596a9fb70bc818ddf601f7086b290a
- question SHA: 8abd1fdad324b753fbedd474405c8d46de9ce14c1fb6ac62733a85a96325baeb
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: change scopeを変えてもapproval通知と判断記録を保持する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Tornar os testes automatizados desnecessários e prosseguir apenas com base na impressão do aprovador.",
      "explanation": "A aprovação manual não substitui os testes automatizados."
    },
    {
      "id": "B",
      "text": "Verifique o impacto da alteração, a janela de alteração e o plano de monitoramento antes de decidir se deve prosseguir.",
      "explanation": "A aprovação manual pode ser usada como um ponto de decisão responsável antes da implantação."
    },
    {
      "id": "C",
      "text": "Faça uma nova compilação de um artefato específico para produção após a aprovação.",
      "explanation": "Esse não é o objetivo da aprovação, pois cria uma diferença em relação ao artefato testado."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cicd-005",
  "objectiveId": "cicd-2",
  "prompt": "A pessoa responsável pela versão implanta uma aplicação Web testada do ambiente de validação para a produção. Escolha um uso apropriado da aprovação manual.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "correct",
  "source": {
    "label": "Aprovações do AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "title": "Aprovação antes da produção",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

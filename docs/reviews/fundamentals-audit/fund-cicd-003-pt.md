## fund-cicd-003
- locale: pt
- revision: 4
- correct: B,D
- asset SHA: 937fc1a4aa464b3da5c14ddbca14ceeb44596a9fb70bc818ddf601f7086b290a
- question SHA: de2632c9f50500288ec3937759660509862c260767320608bac2a16277517dc1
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
- condition-change: 条件変更: approvalやrollback条件を変えてもproduction promotion前の品質/承認境界を維持する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Como a CI foi bem-sucedida, implante em produção sem verificar o plano de monitoramento nem o próximo gate de qualidade.",
      "explanation": "O sucesso da CI, por si só, não garante a segurança em produção; é necessário avaliar as condições da próxima implantação."
    },
    {
      "id": "B",
      "text": "Avalie o próximo gate de qualidade e as condições de implantação para a solução candidata que passou pelas verificações definidas.",
      "explanation": "Os resultados de CI são evidências de testes usadas nas decisões posteriores."
    },
    {
      "id": "C",
      "text": "Descarte os resultados dos testes e faça uma nova compilação manual a partir do mesmo código-fonte para produção.",
      "explanation": "Isso perde a correspondência com os resultados dos testes e pode alterar o artefato implantado."
    },
    {
      "id": "D",
      "text": "Não permita que verificações com falha avancem; analise os logs e as alterações, corrija o problema e execute as verificações novamente.",
      "explanation": "Isso interrompe as falhas antecipadamente e verifica a correção usando as mesmas verificações."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cicd-003",
  "objectiveId": "cicd-1",
  "prompt": "O responsável pela versão usa os resultados de CI da API de pedidos para decidir se deve implantá-la no próximo ambiente. Escolha duas ações apropriadas.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "correct",
  "source": {
    "label": "Conceitos do AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Uso dos resultados de CI",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

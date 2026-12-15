## fund-cicd-001
- locale: pt
- revision: 4
- correct: A
- asset SHA: 937fc1a4aa464b3da5c14ddbca14ceeb44596a9fb70bc818ddf601f7086b290a
- question SHA: 7e48d711c019f4601e76d6da4331c46d74597a6a1ae1332609a7edf0057cadbf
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Incorporar commits e executar builds e testes automaticamente para inspecionar as alterações rapidamente.",
      "explanation": "A CI usa o commit como ponto de partida para executar builds e testes, detectando falhas em um estágio inicial."
    },
    {
      "id": "B",
      "text": "Quando a CI é bem-sucedida, a segurança da produção é garantida sem condições.",
      "explanation": "O sucesso da CI significa que as verificações definidas foram bem-sucedidas; ele não garante contra todos os riscos de produção."
    },
    {
      "id": "C",
      "text": "Verificar apenas se o build foi bem-sucedido e executar os testes após a implantação em produção.",
      "explanation": "A CI exige a execução de builds e testes para que as falhas não sejam encaminhadas às etapas posteriores."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cicd-001",
  "objectiveId": "cicd-1",
  "prompt": "A equipe de desenvolvimento quer inspecionar rapidamente as alterações logo após receber um commit da API de pedidos. Escolha uma descrição correta de integração contínua (CI).",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "correct",
  "source": {
    "label": "Conceitos do AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "A função da CI",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

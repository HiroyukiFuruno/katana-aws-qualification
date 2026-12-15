## fund-cicd-002
- locale: pt
- revision: 4
- correct: C
- asset SHA: 937fc1a4aa464b3da5c14ddbca14ceeb44596a9fb70bc818ddf601f7086b290a
- question SHA: 757bd347532a5b5ca61ab1ae1a7b5983238f0ec76de6adfea89a9055301a7da3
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
- condition-change: 条件変更: triggerを変えてもsource versionとpipeline executionを追跡し、手動コピーを前提にしない。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Executar o mesmo build e os mesmos testes para cada commit pequeno.",
      "explanation": "Quanto menor a distância entre a alteração e os resultados dos testes, mais fácil será rastrear a causa."
    },
    {
      "id": "B",
      "text": "Quando ocorrer uma falha, verificar os logs, as entradas e as alterações e, após a correção, executar novamente as mesmas verificações.",
      "explanation": "Esta é a abordagem correta: não encaminhar a falha para as etapas posteriores e verificá-la nas mesmas condições."
    },
    {
      "id": "C",
      "text": "Não manter os logs de falha; reunir várias semanas de alterações e depois inspecioná-las manualmente.",
      "explanation": "Esta abordagem está incorreta. As diferenças ficam maiores e a base para a correção é perdida, portanto não é possível delimitar a causa."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cicd-002",
  "objectiveId": "cicd-1",
  "prompt": "A equipe de desenvolvimento que alterou a API de pedidos quer delimitar a causa de uma falha durante a integração. Escolha uma abordagem incorreta.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Conceitos do AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Rastrear a causa de falhas de integração",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

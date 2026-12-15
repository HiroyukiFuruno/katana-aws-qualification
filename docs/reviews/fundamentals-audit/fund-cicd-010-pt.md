## fund-cicd-010
- locale: pt
- revision: 4
- correct: B
- asset SHA: 937fc1a4aa464b3da5c14ddbca14ceeb44596a9fb70bc818ddf601f7086b290a
- question SHA: 54430e5726e0aeaeb66c3ddd54da734e5a7de9986c32e0917e30a968d0b2b88e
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: pipeline構成を変えてもexecution履歴とstage状態を追跡する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "É um ponto de parada que permite avançar para a etapa seguinte apenas porque o teste foi executado, independentemente do resultado.",
      "explanation": "Um gate de qualidade avalia se o resultado atende às condições definidas, e não apenas se o teste foi executado."
    },
    {
      "id": "B",
      "text": "É um ponto de parada que impede a implantação no ambiente seguinte de artefatos que não atendem aos testes e aos critérios de aprovação definidos.",
      "explanation": "Essa é a função correta de um gate de qualidade."
    },
    {
      "id": "C",
      "text": "É um mecanismo que reduz o limite no momento em que os requisitos não são atendidos para cumprir o horário programado.",
      "explanation": "Reduzir as condições sem justificativa quando os requisitos não são atendidos elimina o propósito do gate de qualidade."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cicd-010",
  "objectiveId": "cicd-4",
  "prompt": "O responsável pela versão decide se deve fazer a implantação em produção com base nos resultados do ambiente de teste. Selecione uma descrição correta de um gate de qualidade.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "Etapas do AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "Condições de parada do gate de qualidade",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

## fund-cicd-009
- locale: pt
- revision: 4
- correct: B,E
- asset SHA: 937fc1a4aa464b3da5c14ddbca14ceeb44596a9fb70bc818ddf601f7086b290a
- question SHA: a0af2617c8c223beee1319f80b93ca00fb43c81872da77d4b5ae9bacd784a31a
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html|https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html|https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: promotion環境を変えてもartifact integrityと承認境界を維持する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Incorporar a URL de cada ambiente e reconstruir o artefato de produção.",
      "explanation": "A reconstrução cria uma diferença em relação ao artefato testado."
    },
    {
      "id": "B",
      "text": "Fornecer a URL de destino como configuração externa e implantar no ambiente seguinte o digest testado no ambiente de teste.",
      "explanation": "Isso trata as diferenças entre ambientes sem recriar o artefato e mantém o alvo testado igual ao alvo implantado."
    },
    {
      "id": "C",
      "text": "Fazer com que um responsável altere manualmente o destino de produção a cada vez, sem manter um registro.",
      "explanation": "Isso elimina a reprodutibilidade e a auditabilidade."
    },
    {
      "id": "D",
      "text": "Usar a tag “latest” significa que não é necessário identificar o artefato testado.",
      "explanation": "A tag “latest” sozinha não consegue fixar o artefato efetivamente implantado."
    },
    {
      "id": "E",
      "text": "Associar e armazenar o commit de origem, o digest do artefato e os resultados dos testes.",
      "explanation": "Esta é a ação correta, pois permite rastrear a alteração, o artefato e os testes."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-cicd-009",
  "objectiveId": "cicd-3",
  "prompt": "Você está implantando um serviço Web cuja URL de destino é diferente nos ambientes de teste e de produção para o ambiente seguinte, mantendo o mesmo artefato. Selecione duas ações corretas.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "correct",
  "source": {
    "label": "Artefatos do AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "Diferenças entre ambientes e promoção",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

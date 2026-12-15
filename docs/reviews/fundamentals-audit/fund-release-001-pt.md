## fund-release-001
- locale: pt
- revision: 2
- correct: A
- asset SHA: e1677c86e19c53eb84221d2c61be59f2741af328ba3033ac693a147e63442519
- question SHA: 9b166e0c5f415a4ba3ac50b770d69475c70b1d5da0d733bda972ee0b0ab35961
- source URLs: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- AWS URL: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- display URL: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- display sources: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html=>https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "Como uma implantação canário, processar as solicitações restantes usando a versão atualmente em execução",
      "explanation": "É possível verificar os resultados da versão atualizada mantendo limitado o escopo inicial da liberação."
    },
    {
      "id": "B",
      "text": "Parar todas as instâncias da versão atualmente em execução antes de liberar a versão atualizada",
      "explanation": "Se a versão atualmente em execução for interrompida, as solicitações restantes não poderão ser processadas."
    },
    {
      "id": "C",
      "text": "Em uma atualização contínua, sempre substituir todas as tarefas simultaneamente",
      "explanation": "Em uma atualização contínua, as tarefas são substituídas em sequência."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-001",
  "objectiveId": "release-1",
  "prompt": "A pessoa responsável por atualizar uma API de pagamentos primeiro envia parte das solicitações de produção para a versão atualizada e valida os resultados. Escolha uma descrição correta desse método.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "correct",
  "source": {
    "label": "Controladores e estratégias de implantação do Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "Método de liberar a partir de uma pequena parcela",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

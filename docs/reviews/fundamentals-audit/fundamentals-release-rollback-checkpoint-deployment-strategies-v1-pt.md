## fundamentals.release-rollback.checkpoint.deployment-strategies.v1
- locale: pt
- revision: 2
- correct: C
- asset SHA: e1677c86e19c53eb84221d2c61be59f2741af328ba3033ac693a147e63442519
- question SHA: b7998486b3ad314bd183ce8852a117b744ac504c7200e25ea4fedd13de4c2110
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.deployment-strategies.v1",
  "sectionId": "deployment-strategies",
  "objectiveId": "release-1",
  "prompt": "A equipe de operações da API de pedidos quer verificar a versão atualizada usando apenas 5% das solicitações de produção antes de fazer a troca para todos. Escolha uma abordagem que atenda diretamente a esse requisito.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Substituição em lote de tarefas",
      "explanation": "Substituir tudo de uma vez não permite limitar o impacto aos 5% iniciais."
    },
    {
      "id": "B",
      "text": "Troca simultânea de todas as solicitações",
      "explanation": "Não há tempo para validar o tráfego real em uma parte das solicitações."
    },
    {
      "id": "C",
      "text": "Implantação canário",
      "explanation": "No início, apenas uma parte das solicitações é enviada para a versão atualizada."
    },
    {
      "id": "D",
      "text": "Backup do banco de dados",
      "explanation": "Um backup prepara a restauração; ele não roteia o tráfego."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "Controladores e estratégias de implantação do Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "Escolha o escopo do tráfego e a estratégia de troca",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "No início, apenas uma parte das solicitações é enviada para a versão atualizada.",
    "concept": "Diferencie a substituição de tarefas da troca do destino para o qual o tráfego dos usuários é enviado."
  }
}
```

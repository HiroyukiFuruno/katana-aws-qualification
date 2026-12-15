## fund-release-002
- locale: pt
- revision: 2
- correct: C
- asset SHA: e1677c86e19c53eb84221d2c61be59f2741af328ba3033ac693a147e63442519
- question SHA: bbf04693ee628fdecb1f6d114439491385634a843873fd1e61141ffc1bcf5d01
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
      "text": "É possível validar o novo ambiente antes de alternar os usuários",
      "explanation": "É possível preparar o novo ambiente mantendo o ambiente atual em execução."
    },
    {
      "id": "B",
      "text": "Verificar a capacidade dos dois ambientes executados simultaneamente",
      "explanation": "É necessária capacidade suficiente para executar temporariamente os dois ambientes."
    },
    {
      "id": "C",
      "text": "Alternar os usuários de volta reverte automaticamente as alterações nos dados compartilhados",
      "explanation": "A operação de reverter o tráfego não altera os dados."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-release-002",
  "objectiveId": "release-1",
  "prompt": "A pessoa responsável pela operação de uma API de reservas mantém o ambiente atual e o ambiente atualizado em paralelo e, após a validação, direciona o tráfego dos usuários para o ambiente atualizado. Escolha uma descrição incorreta de blue/green.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Controladores e estratégias de implantação do Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "Alternância entre dois ambientes",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

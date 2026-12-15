## fund-release-003
- locale: pt
- revision: 2
- correct: A,D
- asset SHA: e1677c86e19c53eb84221d2c61be59f2741af328ba3033ac693a147e63442519
- question SHA: 5020b4b3b20b18798419fc780a7f673f04513bdfa466566c4462f44f67cb5bf7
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
      "text": "Determinar a porcentagem de solicitações que será enviada primeiro para a versão atualizada",
      "explanation": "Essa é uma condição para escolher um método que possa limitar o impacto."
    },
    {
      "id": "B",
      "text": "Não investigar a compatibilidade mesmo quando as versões anterior e atualizada usam os mesmos dados",
      "explanation": "A compatibilidade dos dados compartilhados é necessária independentemente do método."
    },
    {
      "id": "C",
      "text": "Mesmo sem monitoramento, alternar todos os usuários de uma só vez",
      "explanation": "A detecção de anomalias e a limitação do impacto ficam mais difíceis."
    },
    {
      "id": "D",
      "text": "Confirmar a capacidade para executar os ambientes em paralelo e o procedimento de reversão",
      "explanation": "Isso permite avaliar a viabilidade de um método que alterna entre ambientes."
    },
    {
      "id": "E",
      "text": "Supor que escolher um método permita a recuperação automática de todas as falhas",
      "explanation": "Os problemas nos dados ou nas dependências externas precisam ser verificados separadamente."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-003",
  "objectiveId": "release-1",
  "prompt": "A equipe de operações de uma API de reservas pode usar capacidade adicional temporária, mas quer limitar o impacto sobre os usuários caso um novo recurso apresente comportamento anormal. Escolha duas ações que devem ser realizadas ao escolher um método.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "correct",
  "source": {
    "label": "Controladores e estratégias de implantação do Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "Escolher o método de liberação com base nos requisitos",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

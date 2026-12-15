## fund-release-011
- locale: pt
- revision: 3
- correct: B
- asset SHA: e1677c86e19c53eb84221d2c61be59f2741af328ba3033ac693a147e63442519
- question SHA: 80526888d9fa07c830136ed0bbd91ee349dd170b6218eab90d21aa5a41929ccd
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html=>https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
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
      "text": "Identificar os pedidos aceitos no banco de dados original depois das 09:00.",
      "explanation": "Isso permite conhecer a diferença entre o estado do destino restaurado e os pedidos aceitos depois do momento da restauração."
    },
    {
      "id": "B",
      "text": "Supor que, como a restauração terminou, todos os pedidos posteriores às 09:00 também estão no banco restaurado.",
      "explanation": "Foi restaurado o snapshot das 09:00; os pedidos aceitos depois desse momento não estão incluídos."
    },
    {
      "id": "C",
      "text": "Antes da troca, comparar os pedidos dos bancos original e restaurado e decidir quais diferenças aplicar e qual procedimento usar.",
      "explanation": "Assim, os pedidos já aceitos poderão ser tratados também depois da troca."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-release-011",
  "objectiveId": "release-4",
  "prompt": "A pessoa responsável pela operação de um serviço de pedidos restaurou em outro banco de dados um snapshot do banco original de 09:00. O serviço original continuou aceitando pedidos depois das 09:00 e a troca para o banco restaurado ainda não ocorreu. Qual decisão está incorreta para fazer a troca sem perder os pedidos aceitos?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Restauração a partir de um snapshot do Amazon RDS",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html"
  },
  "title": "Pedidos feitos após o backup",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

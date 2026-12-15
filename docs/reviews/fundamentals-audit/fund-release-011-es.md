## fund-release-011
- locale: es
- revision: 3
- correct: B
- asset SHA: 44cba027fd0cb2b1cd3dfc47f5cd6fe9a431935205963a4890278cb6b8e3e119
- question SHA: 6c844dba91d89067ae8cac00749a612e1a561ab5c2d3087599cf65d54c7e609e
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "Identificar los pedidos aceptados en la base de datos original después de las 09:00.",
      "explanation": "Permite conocer la diferencia entre el estado del destino restaurado y los pedidos aceptados después del momento de la restauración."
    },
    {
      "id": "B",
      "text": "Suponer que, al haber terminado la restauración, todos los pedidos posteriores a las 09:00 también están en la base restaurada.",
      "explanation": "La restauración corresponde a la instantánea de las 09:00; no incluye los pedidos aceptados después de ese momento."
    },
    {
      "id": "C",
      "text": "Antes del cambio, comparar los pedidos de la base original y de la restaurada, y decidir las diferencias que deben aplicarse y el procedimiento.",
      "explanation": "Así se podrán tratar los pedidos ya aceptados también después del cambio."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-release-011",
  "objectiveId": "release-4",
  "prompt": "La persona responsable de operar un servicio de pedidos restauró en otra base de datos una instantánea de la base de datos tomada a las 09:00. El servicio original siguió aceptando pedidos después de las 09:00 y todavía no se ha cambiado a la base restaurada. ¿Qué decisión es incorrecta para cambiar sin perder los pedidos aceptados?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Restauración desde una instantánea de Amazon RDS",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html"
  },
  "title": "Pedidos realizados después de la copia de seguridad",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

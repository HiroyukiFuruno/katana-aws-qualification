## fund-release-011
- locale: fr
- revision: 3
- correct: B
- asset SHA: 5c4cfd39d05e0a9b4bb87e50b1f703177ecb38a892fe7032913e4ee3f453712e
- question SHA: 9e961e66743f171dc76c7bbd9a5396f8620a59f4e41bfcc3e04d5ab792521c07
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "Identifier les commandes acceptées dans la base de données d'origine après 09:00.",
      "explanation": "Cela permet de connaître la différence entre l'état de la cible restaurée et les commandes acceptées après le moment de la restauration."
    },
    {
      "id": "B",
      "text": "Considérer que, puisque la restauration est terminée, toutes les commandes postérieures à 09:00 se trouvent également dans la base restaurée.",
      "explanation": "La restauration correspond à l'instantané de 09:00 ; elle ne comprend pas les commandes acceptées ensuite."
    },
    {
      "id": "C",
      "text": "Avant la bascule, comparer les commandes des bases d'origine et restaurée, puis décider des différences à appliquer et de la procédure.",
      "explanation": "Les commandes déjà acceptées pourront ainsi être prises en compte après la bascule."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-release-011",
  "objectiveId": "release-4",
  "prompt": "Le responsable de l'exploitation du service de commandes a restauré dans une autre base de données un instantané de la base pris à 09:00. Le service d'origine a continué à accepter des commandes après 09:00 et la bascule vers la base restaurée n'a pas encore eu lieu. Quelle décision est incorrecte pour basculer sans perdre les commandes acceptées ?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Restauration à partir d'un instantané Amazon RDS",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html"
  },
  "title": "Commandes passées après la sauvegarde",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

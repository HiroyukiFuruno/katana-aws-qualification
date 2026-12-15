## fundamentals.core-services.checkpoint.database.v1
- locale: fr
- revision: 2
- correct: B
- asset SHA: dafff7e0dbcfdf4ea32dd87d96c770641bf12a45420b51eba6e28b35738dffb7
- question SHA: 7c20dcee8c77b27e240e8907cdee244f18a1e5110e26ae356ff8ef2e1a5b3c8d
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html|https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html|https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: 固定キー中心で結合/複数行トランザクションが不要ならDynamoDBを比較する。顧客ID・日時検索、結合、同時更新の条件ではBが第一候補になる。
- locale reading judgement: fr は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.database.v1",
  "sectionId": "database",
  "objectiveId": "database",
  "prompt": "Un développeur recherche des commandes par ID client et par date, et effectue des jointures entre plusieurs tables. Des transactions sont nécessaires pour mettre à jour simultanément les commandes et leurs détails. Choisissez un service à examiner en premier.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "Envisager RDS et vérifier les exigences relationnelles",
      "explanation": "Les jointures et les transactions sont les critères de comparaison."
    },
    {
      "id": "A",
      "text": "Toujours choisir DynamoDB sans examiner les exigences",
      "explanation": "Choisissez DynamoDB après avoir vérifié la conception des clés."
    },
    {
      "id": "C",
      "text": "Effectuer une jointure à l’aide des seuls noms de fichiers S3",
      "explanation": "S3 ne fournit pas de jointures relationnelles."
    },
    {
      "id": "D",
      "text": "Faire d’EBS une base de données directement partagée entre plusieurs AZ",
      "explanation": "EBS ne fournit pas de fonctionnalités d’interrogation de base de données."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "Présentation des services de base de données AWS",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Base de données : choisir en fonction des requêtes",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```

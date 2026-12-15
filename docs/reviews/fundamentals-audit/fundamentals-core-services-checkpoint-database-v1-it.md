## fundamentals.core-services.checkpoint.database.v1
- locale: it
- revision: 2
- correct: B
- asset SHA: 0a7fd6d435342be4a16b65cfbc1285f8ac6ef1c42a726e7a8225c7d635322c22
- question SHA: f4a84cfa7f587b2ab220c73abb3f1160d1a8c0fbd0b3cb4c1aaed937d612842b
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
- locale reading judgement: it は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.database.v1",
  "sectionId": "database",
  "objectiveId": "database",
  "prompt": "Uno sviluppatore cerca gli ordini in base all’ID cliente e alla data e unisce più tabelle. Per aggiornare contemporaneamente gli ordini e i dettagli sono necessarie transazioni. Scegli un servizio da considerare per primo.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "Considerare RDS e verificare i requisiti relazionali",
      "explanation": "Le unioni e le transazioni sono i criteri di confronto."
    },
    {
      "id": "A",
      "text": "Scegliere sempre DynamoDB senza esaminare i requisiti",
      "explanation": "Scegli DynamoDB dopo aver verificato la progettazione delle chiavi."
    },
    {
      "id": "C",
      "text": "Eseguire l’unione usando solo i nomi dei file S3",
      "explanation": "S3 non fornisce unioni relazionali."
    },
    {
      "id": "D",
      "text": "Usare EBS direttamente come database condiviso tra più AZ",
      "explanation": "EBS non fornisce funzionalità di query del database."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "Panoramica dei servizi di database AWS",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Database: scegliere in base alle query",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```

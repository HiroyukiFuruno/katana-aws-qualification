## fundamentals.core-services.checkpoint.database.v1
- locale: ko
- revision: 2
- correct: B
- asset SHA: 171f1a6af80f9e3011cbf05e6ad802e9bdadff48b4f4a886d02e5b87406b9972
- question SHA: 0ce07a287ea44ba22600c2be4ad4b45ed1ce2325574d8db71b73a03c472882af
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
- locale reading judgement: ko は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.database.v1",
  "sectionId": "database",
  "objectiveId": "database",
  "prompt": "개발자는 고객 ID와 날짜로 주문을 검색하고 여러 테이블을 조인합니다. 주문과 세부 항목을 동시에 업데이트하려면 트랜잭션이 필요합니다. 우선 고려할 서비스를 하나 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "RDS를 후보로 고려하고 관계형 요구 사항을 확인",
      "explanation": "조인과 트랜잭션이 비교 기준입니다."
    },
    {
      "id": "A",
      "text": "요구 사항을 검토하지 않고 항상 DynamoDB 선택",
      "explanation": "키 설계를 확인한 후 DynamoDB를 선택해야 합니다."
    },
    {
      "id": "C",
      "text": "S3 파일 이름만 사용하여 조인",
      "explanation": "S3는 관계형 조인을 제공하지 않습니다."
    },
    {
      "id": "D",
      "text": "여러 AZ에서 EBS를 직접 공유 데이터베이스로 사용",
      "explanation": "EBS는 데이터베이스 쿼리 기능을 제공하지 않습니다."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS 데이터베이스 서비스 개요",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "데이터베이스: 쿼리를 기준으로 선택",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```

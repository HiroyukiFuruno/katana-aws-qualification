## fund-data-109
- locale: ko
- revision: 3
- correct: A,B
- asset SHA: 5cb26aa0c24976b71b1408aa86a6373817d1d8d8c968f6f1591274167c1cc3f5
- question SHA: c3e6bf8a9ff7b5b92814158ecd4a637c42d8e5d0d971fd8e61021c90e330c4a3
- source URLs: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display sources: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html=>https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: 復元先や時間目標を変えてもrestore job成功だけでなく業務操作/既存データ照会を確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "장애 발생을 가정한 시점부터 복원 대상으로 전환하여 주문을 받을 수 있게 될 때까지의 시간을 측정한다.",
      "explanation": "복구 시간에는 백업 복원뿐 아니라 연결 전환과 주문 서비스의 동작 확인에 걸리는 시간도 포함합니다."
    },
    {
      "id": "B",
      "text": "주문 애플리케이션을 복원 대상에 연결하고 테스트 주문 등록과 복원 시점에 있던 주문 조회가 성공하는지 확인한다.",
      "explanation": "사용자에게 필요한 주문 작업을 애플리케이션에서 복원 대상에 연결하여 확인합니다."
    },
    {
      "id": "C",
      "text": "데이터베이스 복원 작업이 성공하면 주문 서비스를 재개할 수 있다고 판단한다.",
      "explanation": "복원 작업의 성공만으로는 주문 애플리케이션이 복원 대상에 연결되어 주문을 처리할 수 있는지까지 확인할 수 없습니다."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-data-109",
  "objectiveId": "recovery",
  "prompt": "주문 처리 팀은 주문 데이터베이스를 사용할 수 없게 된 경우에 대비한 훈련을 실시합니다. 백업을 다른 데이터베이스로 복원하고 장애 발생부터 30분 이내에 주문 서비스를 재개할 수 있는지 확인합니다. 이 판단에 필요한 확인을 2개 선택하십시오.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Backup 복원 테스트",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "백업 및 복원",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

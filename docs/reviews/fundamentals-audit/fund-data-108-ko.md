## fund-data-108
- locale: ko
- revision: 2
- correct: B
- asset SHA: 5cb26aa0c24976b71b1408aa86a6373817d1d8d8c968f6f1591274167c1cc3f5
- question SHA: 8a38dcdb23abfd73b788182be785306a6167fd4eb27f6de156a10405ce297662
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
- condition-change: 条件変更: RTO/RPO目標を変えても分離restore後の時間・整合性確認を行う。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "복구 시간을 측정하고 RTO와 비교한다",
      "explanation": "필요한 시간을 실제로 측정할 수 있습니다."
    },
    {
      "id": "B",
      "text": "복원 후 주문 수를 확인하지 않는다",
      "explanation": "일관성을 판단할 수 없습니다."
    },
    {
      "id": "C",
      "text": "복구 시점을 확인하고 RPO와 비교한다",
      "explanation": "얼마나 복구되었는지 확인할 수 있습니다."
    },
    {
      "id": "D",
      "text": "격리된 복원 대상을 정하고 테스트한다",
      "explanation": "먼저 프로덕션에 영향을 주지 않는 복원 대상을 준비합니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-108",
  "objectiveId": "recovery",
  "prompt": "주문 서비스 운영 팀은 장애에 대비하여 데이터베이스 백업에서 주문 데이터를 복원할 수 있는지 확인합니다. 복구 시간과 허용 가능한 데이터 손실량에 대한 목표가 있습니다. 검증 절차로 잘못된 것을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Backup 복원 테스트",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "복구 목표",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

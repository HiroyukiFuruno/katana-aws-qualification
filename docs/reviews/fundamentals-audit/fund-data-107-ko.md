## fund-data-107
- locale: ko
- revision: 3
- correct: A,B
- asset SHA: 5cb26aa0c24976b71b1408aa86a6373817d1d8d8c968f6f1591274167c1cc3f5
- question SHA: f185d83cc5a3ad6565746773b6565bb406dcbafdbfd7029f1b358d07a4e72608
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
- condition-change: 条件変更: backup成功通知を変えてもrestore可能性、分離テスト、上書き回避を実測する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "성공 알림을 저장하고 종료한다.",
      "explanation": "생성 성공만으로는 사용 가능함을 입증할 수 없습니다."
    },
    {
      "id": "B",
      "text": "프로덕션 데이터베이스에 무조건 덮어써서 복원한다.",
      "explanation": "안전한 테스트 절차가 아닙니다."
    },
    {
      "id": "C",
      "text": "격리된 대상에 복원하고 무결성과 애플리케이션 연결을 확인한다.",
      "explanation": "실제 복원과 사용 가능성 확인을 통해 검증할 수 있습니다."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-data-107",
  "objectiveId": "recovery",
  "prompt": "AWS Backup 작업이 성공했습니다. 복구 가능성을 확인하기 위한 다음 단계 중 잘못된 두 가지를 선택하세요.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Backup 복원 테스트",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "복원 테스트",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

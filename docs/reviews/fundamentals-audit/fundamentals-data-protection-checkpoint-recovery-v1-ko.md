## fundamentals.data-protection.checkpoint.recovery.v1
- locale: ko
- revision: 2
- correct: B
- asset SHA: 5cb26aa0c24976b71b1408aa86a6373817d1d8d8c968f6f1591274167c1cc3f5
- question SHA: 302910ecde817227743611da6176faa15724872a5cb3a2fe65fb0b9f2e8f53bd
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: backup対象を変えても分離先restore、時間、整合性、接続を記録する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.recovery.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "백업 성공과 복원 가능성을 구분하여 검증하기",
  "prompt": "데이터베이스 담당자가 백업 생성이 성공했음을 확인했습니다. 그러나 복구 시간 목표(RTO) 내에 주문 처리를 재개할 수 있는지는 아직 확인하지 않았습니다. 다음에 수행할 검증을 하나 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "recovery",
  "sectionId": "recovery",
  "application": "integrate",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "성공 알림을 감사 추적 기록으로 남기고 종료합니다.",
      "explanation": "복원 가능성을 입증하지 못합니다."
    },
    {
      "id": "B",
      "text": "격리된 대상 위치로 복원하고 소요 시간, 무결성 및 애플리케이션 연결을 기록합니다.",
      "explanation": "목표와 실제 측정 결과를 비교할 수 있습니다."
    },
    {
      "id": "C",
      "text": "프로덕션 데이터를 삭제한 후 복원을 시도합니다.",
      "explanation": "안전한 테스트가 아닙니다."
    },
    {
      "id": "D",
      "text": "RTO를 실제 측정 결과에 맞게 변경합니다.",
      "explanation": "먼저 실제 측정이 필요합니다."
    }
  ],
  "source": {
    "label": "AWS Backup 복원 테스트",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "learning": {
    "reason": "목표와 실제 측정 결과를 비교할 수 있습니다.",
    "concept": "복원 검증"
  }
}
```

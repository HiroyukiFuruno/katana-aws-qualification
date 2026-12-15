## fund-data-112
- locale: ko
- revision: 2
- correct: B,C
- asset SHA: 5cb26aa0c24976b71b1408aa86a6373817d1d8d8c968f6f1591274167c1cc3f5
- question SHA: e7c8f884e9062acf791c207d1621316b25e78799f223c031207bd4bff7775ceb
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: rotation scheduleを変えても旧secretをログ出力せず、実行roleを過剰化しない。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "애플리케이션이 새 값을 사용하여 연결할 수 있는지 확인",
      "explanation": "업데이트 후 사용 측을 검증할 수 있습니다."
    },
    {
      "id": "B",
      "text": "비교를 위해 이전 값을 장애 로그에 출력",
      "explanation": "이전 값도 비밀 정보이므로 출력해서는 안 됩니다."
    },
    {
      "id": "C",
      "text": "실행 역할을 관리자 역할로 변경",
      "explanation": "과도한 권한은 필요하지 않습니다."
    },
    {
      "id": "D",
      "text": "로그 또는 오류 응답에 값이 표시되지 않는지 확인",
      "explanation": "표시 경로를 통한 유출을 방지합니다."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-112",
  "objectiveId": "secrets",
  "prompt": "주문 애플리케이션 담당자가 AWS Secrets Manager에서 데이터베이스 자격 증명을 로테이션한 후 동작을 확인합니다. 확인 방법으로 잘못된 두 가지를 선택하세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "secrets",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Secrets Manager 로테이션 일정",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html"
  },
  "title": "비밀 정보 로테이션",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

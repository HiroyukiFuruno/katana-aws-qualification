## fund-data-112
- locale: en
- revision: 2
- correct: B,C
- asset SHA: 5f276ab71d8628ac972a1c1676876afff07ba5d05035dde821a67555ae4ecc01
- question SHA: ef70af5c4191a6d63ece3b85aa149605f161fe88696ec8a93a099540bd0e284f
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Verify that the application can connect using the new value",
      "explanation": "This verifies the consumer after the update."
    },
    {
      "id": "B",
      "text": "Output the old value to an incident log for comparison",
      "explanation": "The old value is also a secret and must not be output."
    },
    {
      "id": "C",
      "text": "Change the execution role to an administrator role",
      "explanation": "Excessive permissions are unnecessary."
    },
    {
      "id": "D",
      "text": "Verify that the value does not appear in logs or error responses",
      "explanation": "This prevents leakage through display paths."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-112",
  "objectiveId": "secrets",
  "prompt": "A person responsible for the order application verifies its behavior after rotating database credentials in AWS Secrets Manager. Select two methods that are incorrect for verification.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "secrets",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Secrets Manager rotation schedules",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html"
  },
  "title": "Secret Rotation",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

## fund-data-112
- locale: ja
- revision: 2
- correct: B,C
- asset SHA: f5942b588f0c6700a6a7382c4caf4e76f6cf3c641570dac6d76a87e92b948294
- question SHA: a8bb74007482ad642a5c851e698e38b4650d9f5b070db38f5e2b48af7d4b011d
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "アプリが新しい値で接続できることを確認する",
      "explanation": "更新後の利用側を検証できます。"
    },
    {
      "id": "B",
      "text": "旧値を障害ログへ出して比較する",
      "explanation": "旧値も秘密であり出力してはいけません。"
    },
    {
      "id": "C",
      "text": "実行ロールを管理者へ変更する",
      "explanation": "過剰権限は不要です。"
    },
    {
      "id": "D",
      "text": "ログ・エラー応答に値が出ていないことを確認する",
      "explanation": "表示経路の漏えいを防ぎます。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-112",
  "objectiveId": "secrets",
  "prompt": "注文アプリケーションの担当者が、AWS Secrets Manager でデータベースの認証情報をローテーションした後の動作を確認します。確認方法として誤っているものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "secrets",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Secrets Manager rotation schedules",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html"
  },
  "title": "秘密情報のローテーション",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

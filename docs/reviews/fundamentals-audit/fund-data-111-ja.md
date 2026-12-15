## fund-data-111
- locale: ja
- revision: 3
- correct: A
- asset SHA: f5942b588f0c6700a6a7382c4caf4e76f6cf3c641570dac6d76a87e92b948294
- question SHA: 3e21a2f52d4dd11776e406089031d383a19cce91727b55087c706aec5c585c82
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret名を変えてもGetSecretValueを対象ARNへ限定し全secret許可を避ける。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "secret-aのARNを対象として、secretsmanager:GetSecretValueを許可する。",
      "explanation": "必要なシークレットと、値を取得する操作だけに許可を限定できます。"
    },
    {
      "id": "B",
      "text": "アカウント内のすべてのシークレットに対してsecretsmanager:GetSecretValueを許可する。",
      "explanation": "取得操作は合っていますが、secret-a以外のシークレットにもアクセスできるため範囲が広すぎます。"
    },
    {
      "id": "C",
      "text": "secret-aのARNを対象として、secretsmanager:DescribeSecretだけを許可する。",
      "explanation": "DescribeSecretで得られるのはシークレットのメタデータです。値の取得にはGetSecretValueの許可が必要です。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-111",
  "objectiveId": "secrets",
  "prompt": "注文アプリケーションの開発担当者は、実行ロールにAWS Secrets Managerの権限を付けます。アプリケーションがSecrets Managerで行うのは、シークレットsecret-aの値の取得だけです。IAMポリシーに付ける権限として最も適切なものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Secrets Manager retrieving secrets",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html"
  },
  "title": "秘密情報の取得権限",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

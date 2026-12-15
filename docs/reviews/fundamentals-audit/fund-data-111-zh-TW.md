## fund-data-111
- locale: zh-TW
- revision: 3
- correct: A
- asset SHA: d43c1726ffd8d4c9adb6e41ee3c5f1d4306f812e7caf71ea3de3e05f01672b65
- question SHA: f75057176626d323040a82de6a10d5556084c4db8e08177f6c2d937ef701e06b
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "將資源限制為 secret-a 的 ARN，並允許 secretsmanager:GetSecretValue。",
      "explanation": "可以將權限限制為所需的秘密和取得值這項操作。"
    },
    {
      "id": "B",
      "text": "允許對帳戶中的所有秘密執行 secretsmanager:GetSecretValue。",
      "explanation": "操作是正確的，但還允許存取 secret-a 以外的秘密，範圍過大。"
    },
    {
      "id": "C",
      "text": "將資源限制為 secret-a 的 ARN，並只允許 secretsmanager:DescribeSecret。",
      "explanation": "DescribeSecret 只能取得秘密的中繼資料；取得值需要 secretsmanager:GetSecretValue。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-111",
  "objectiveId": "secrets",
  "prompt": "訂單應用程式的開發人員要為執行角色新增 AWS Secrets Manager 權限。應用程式在 Secrets Manager 中只需要取得秘密 secret-a 的值。請選擇 IAM 政策中最適合的一項權限。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Secrets Manager 取得機密資訊",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html"
  },
  "title": "取得機密資訊的權限",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

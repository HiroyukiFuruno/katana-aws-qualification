## fund-data-111
- locale: en
- revision: 3
- correct: A
- asset SHA: 5f276ab71d8628ac972a1c1676876afff07ba5d05035dde821a67555ae4ecc01
- question SHA: 21ce8d102aeb7b4aab88d8a9859ec910581cd19273cf5bafbbf81b24f79d3fea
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Allow secretsmanager:GetSecretValue for the ARN of secret-a.",
      "explanation": "The permission can be limited to the required secret and the operation that retrieves its value."
    },
    {
      "id": "B",
      "text": "Allow secretsmanager:GetSecretValue for every secret in the account.",
      "explanation": "The operation is correct, but the scope is too broad because it also allows access to secrets other than secret-a."
    },
    {
      "id": "C",
      "text": "Allow only secretsmanager:DescribeSecret for the ARN of secret-a.",
      "explanation": "DescribeSecret returns secret metadata. GetSecretValue permission is required to retrieve the value."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-111",
  "objectiveId": "secrets",
  "prompt": "A developer for an order application is granting AWS Secrets Manager permissions to the execution role. The application only retrieves the value of the secret secret-a from Secrets Manager. Select the most appropriate IAM policy permission.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Secrets Manager retrieving secrets",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/retrieving-secrets.html"
  },
  "title": "Secret Retrieval Permissions",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

## fund-data-110
- locale: en
- revision: 3
- correct: B
- asset SHA: 5f276ab71d8628ac972a1c1676876afff07ba5d05035dde821a67555ae4ecc01
- question SHA: a1abe62950ae088c60a1f1ca912d60411ff26b6b0347f9552e0d37562deece2b
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret用途を変えてもsource codeのtokenを失効・交換しSecrets Managerからruntime取得する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "The token is stored in Secrets Manager, and the order application retrieves it using its execution role.",
      "explanation": "This separates secrets from application code and controls the retrieval scope through the execution role."
    },
    {
      "id": "B",
      "text": "The token is recorded as a plaintext constant in source code and remains in the repository's change history.",
      "explanation": "Someone who can view the history may have obtained the token. Revoke it at the issuer, switch to a new token, store the new token in Secrets Manager, and have the application retrieve it through its execution role."
    },
    {
      "id": "C",
      "text": "When logging API errors, the field that would record the token itself is omitted.",
      "explanation": "This retains records needed for troubleshooting while reducing a path by which the token could leak through logs."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-110",
  "objectiveId": "secrets",
  "prompt": "An operator is inspecting an order application that uses a token for an external API. Select one place to prioritize for correction to manage the token securely.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Secrets Manager User Guide",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "title": "Storing Secrets",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

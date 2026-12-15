## fundamentals.data-protection.checkpoint.secrets.v1
- locale: en
- revision: 2
- correct: D
- asset SHA: 5f276ab71d8628ac972a1c1676876afff07ba5d05035dde821a67555ae4ecc01
- question SHA: e941662b8b829607a3e0e22e6be52a83e3ad53dda339c44a575ca46c950c32ce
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret用途を変えてもSecrets Managerへ移し取得主体を限定し、ログから値を除く。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.secrets.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Separate secret storage, retrieval, and display",
  "prompt": "An operations administrator found a token for an external API used by an order-processing application in the source code and error logs. Choose one action to improve secret management.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "secrets",
  "sectionId": "secrets",
  "application": "apply",
  "correct": [
    "D"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Make the logs public to everyone for monitoring",
      "explanation": "This broadens the scope of the leak."
    },
    {
      "id": "B",
      "text": "Move it to another source file",
      "explanation": "The plaintext problem remains."
    },
    {
      "id": "C",
      "text": "Make the execution role an administrator",
      "explanation": "This does not solve the storage and display problems."
    },
    {
      "id": "D",
      "text": "Move it to Secrets Manager, restrict who can retrieve it, and remove the value from the logs",
      "explanation": "This separates storage, retrieval, and display."
    }
  ],
  "source": {
    "label": "AWS Secrets Manager User Guide",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "learning": {
    "reason": "This separates storage, retrieval, and display.",
    "concept": "Secrets"
  }
}
```

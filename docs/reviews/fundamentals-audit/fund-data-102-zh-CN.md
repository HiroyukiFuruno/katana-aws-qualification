## fund-data-102
- locale: zh-CN
- revision: 2
- correct: A
- asset SHA: f4666363a315c3c531e45b344b39da5b85e841af947dab50157b5af481a3eaba
- question SHA: 7126d46cdc121262e04da91f0e6e5180d678422c978499bf4515c82f19e4603f
- source URLs: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- AWS URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- display URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- display sources: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html=>https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: keyを別CMKへ変えてもSSE-KMS指定keyと実行roleのkms:Decryptを別確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "只要确认正在使用 HTTPS，就可以判断发票是使用指定的 KMS 密钥存储的。",
      "explanation": "HTTPS 保护的是通信。必须单独确认存储在 S3 中的对象所采用的加密方式和密钥。"
    },
    {
      "id": "B",
      "text": "确认已存储发票的加密方式为 SSE-KMS，且密钥是组织指定的密钥。",
      "explanation": "这样可以确认已存储的对象是否符合数据保护要求。"
    },
    {
      "id": "C",
      "text": "确认应用程序用于写入的执行角色是否具有使用目标 KMS 密钥的权限。",
      "explanation": "除了允许写入 S3 的权限外，还要确认 SSE-KMS 所需的密钥使用权限。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-102",
  "objectiveId": "encryption",
  "prompt": "Web 管理员将通过 HTTPS 接收的发票存储在 S3 中。组织规定，存储的发票必须使用指定的 KMS 密钥。请选择在确认此要求时不正确的一项判断。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "encryption",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon S3 SSE-KMS",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html"
  },
  "title": "静态数据的保护",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

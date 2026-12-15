## fundamentals.data-protection.checkpoint.encryption.v1
- locale: zh-CN
- revision: 3
- correct: A
- asset SHA: f4666363a315c3c531e45b344b39da5b85e841af947dab50157b5af481a3eaba
- question SHA: e99bd257ab1962b37d876c55dcd1cbe204430723b071d26be5505a6ea83c7e05
- source URLs: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- AWS URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- display URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- display sources: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html=>https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: TLS区間やS3 bucketを変えても転送中と保存時暗号化、指定keyを別々に確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.encryption.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "分别保护传输中和静态的数据",
  "prompt": "订单系统的开发人员将用户从浏览器发送到订单 API 的发票，由订单 API 保存到 Amazon S3。组织要求浏览器到 API、API 到 S3 两个区间都使用 HTTPS，并要求保存到 S3 的对象使用指定 KMS 密钥的 SSE-KMS。请选择一种同时验证这两项要求的方法。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "encryption",
  "sectionId": "encryption",
  "application": "integrate",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "确认两个区间实际使用 HTTPS，并确认 S3 对象已应用 SSE-KMS 和指定的 KMS 密钥。",
      "explanation": "通信加密要分别确认两个区间，静态加密要确认 S3 对象的方式和密钥。"
    },
    {
      "id": "B",
      "text": "确认浏览器到 API 的 HTTPS 以及 S3 对象已应用指定的 KMS 密钥。",
      "explanation": "没有确认 API 到 S3 的通信是否使用 HTTPS。即使对象加密保存，也不能说明之前的通信已加密。"
    },
    {
      "id": "C",
      "text": "确认两个区间的 HTTPS，并判断只要对象受到 S3 默认加密保护就足够。",
      "explanation": "S3 默认使用的 SSE-S3 设置不能证明使用了组织指定的 KMS 密钥。"
    },
    {
      "id": "D",
      "text": "确认两个区间的 HTTPS 和 S3 对象使用 SSE-KMS 加密，但不检查实际使用的密钥。",
      "explanation": "即使使用 SSE-KMS，也必须确认实际使用的是组织指定的密钥。"
    }
  ],
  "source": {
    "label": "Amazon S3 默认加密",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html"
  },
  "learning": {
    "reason": "通信和存储是不同的边界。",
    "concept": "传输中和静态的数据"
  }
}
```

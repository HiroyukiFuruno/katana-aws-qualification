## fundamentals.data-protection.checkpoint.kms.v1
- locale: zh-CN
- revision: 3
- correct: C
- asset SHA: f4666363a315c3c531e45b344b39da5b85e841af947dab50157b5af481a3eaba
- question SHA: 355418f977ad77ca2833417fe0f46190a176c38f6a458db9b5796e116313ddf3
- source URLs: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- AWS URL: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- display URL: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- display sources: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html=>https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: principalやobjectを変えてもs3:GetObject、kms:Decrypt、key policy/IAM/grantを分離する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.kms.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "分别确认 KMS 密钥和访问权限",
  "prompt": "运营人员正在调查：发票应用程序的执行角色无法读取同一 AWS 账户中使用 SSE-KMS 加密的 Amazon S3 对象。为了区分 S3 读取权限和 AWS KMS 解密权限哪一项不足，应确认什么？请选择一项。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "kms",
  "sectionId": "kms",
  "application": "apply",
  "correct": [
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "确认应用使用的 KMS 密钥 ARN，并在能够识别密钥后判断解密也已获准。",
      "explanation": "ARN 是密钥标识符。知道 ARN 并不表示执行角色已获准解密。"
    },
    {
      "id": "B",
      "text": "在 S3 存储桶中允许执行角色读取，就判断 AWS KMS 解密权限也已授予。",
      "explanation": "S3 读取权限和 KMS 密钥解密权限是分开的。在存储桶中允许读取不会授予 KMS 权限。"
    },
    {
      "id": "C",
      "text": "分别确认执行角色能否对对象执行 s3:GetObject，以及能否使用目标密钥执行 kms:Decrypt。",
      "explanation": "确认 S3 的允许和拒绝；对 KMS 则确认实际使用的授权路径，例如密钥策略直接授权、委托给 IAM 的授权或 Grant。"
    },
    {
      "id": "D",
      "text": "只要 AWS KMS 允许解密，就不确认 S3 对象读取权限。",
      "explanation": "即使允许解密，如果没有从 S3 获取对象的权限，也无法读取对象。"
    }
  ],
  "source": {
    "label": "AWS KMS 密钥策略",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "learning": {
    "reason": "这样可以确认数据和密钥的授权边界。",
    "concept": "KMS 权限"
  }
}
```

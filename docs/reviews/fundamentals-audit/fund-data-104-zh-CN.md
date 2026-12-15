## fund-data-104
- locale: zh-CN
- revision: 3
- correct: B,C
- asset SHA: f4666363a315c3c531e45b344b39da5b85e841af947dab50157b5af481a3eaba
- question SHA: f858f2f455dfd4e0912d35edb01c6f627a508c86186dfe1d444fa5c2c1f66a49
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: roleを別主体へ変えてもS3 read、KMS decrypt、trust policyを分離して確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "检查执行角色是否分别被允许读取目标对象以及使用目标 KMS 密钥解密。",
      "explanation": "获取对象和解密是不同的操作。分别检查允许和拒绝，可以缩小失败范围。"
    },
    {
      "id": "B",
      "text": "只要能按名称找到 KMS 密钥，就判断已获准解密，不调查解密权限。",
      "explanation": "能够识别密钥不能证明角色获准执行 kms:Decrypt。"
    },
    {
      "id": "C",
      "text": "只检查执行角色的信任策略；只要 API 能承担角色，就判断 S3 读取也已获准。",
      "explanation": "信任策略决定哪些主体可以承担角色。角色能够被承担，并不代表 S3 读取或 KMS 解密权限已获准。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-104",
  "objectiveId": "kms",
  "prompt": "订单 API 的运营人员确认：API 使用执行角色读取由 SSE-KMS 加密的 S3 对象时返回 AccessDenied。API 已经承担了执行角色。对于这次读取失败，哪些调查或处理方式是错误的？请选择两项。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS KMS 密钥策略",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "KMS 使用权限",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

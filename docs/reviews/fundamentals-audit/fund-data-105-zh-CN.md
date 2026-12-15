## fund-data-105
- locale: zh-CN
- revision: 4
- correct: A
- asset SHA: f4666363a315c3c531e45b344b39da5b85e841af947dab50157b5af481a3eaba
- question SHA: b30eb46219f68940d98309d2d54070eb1120fe1c1d92f9fe25c127cb0cc6c779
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
- condition-change: 条件変更: IAM allowを追加してもkey policyが委任しなければDecrypt不可というKMS評価境界は維持する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "因为执行角色的 IAM 策略已允许，所以当前设置可以使用目标密钥解密。",
      "explanation": "目标密钥的密钥策略未启用 IAM 授权，也没有直接授权或 Grant；仅有 IAM 策略允许并不能解密。"
    },
    {
      "id": "B",
      "text": "如果通过 IAM 策略管理授权，应在目标密钥的密钥策略中启用账户的 IAM 策略授权。",
      "explanation": "只有密钥策略允许账户使用 IAM 策略授权后，才能使用角色 IAM 策略对目标密钥的授权。"
    },
    {
      "id": "C",
      "text": "如果密钥策略启用了 IAM 授权、执行角色获准使用目标密钥执行 kms:Decrypt，且没有显式拒绝，即使没有 Grant 也可以解密。",
      "explanation": "在同一账户中，可以通过 IAM 授权使用目标密钥；未被其他策略拒绝时不需要额外添加 Grant。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-105",
  "objectiveId": "kms",
  "prompt": "订单处理运营人员已在执行角色的 IAM 策略中允许使用同一 AWS 账户的客户管理 KMS 密钥执行 kms:Decrypt。目标密钥的密钥策略未启用 IAM 策略授权，也没有直接允许该执行角色或 Grant。在此状态下，请选择一项错误的说明。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS KMS 密钥策略",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "KMS 授权",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

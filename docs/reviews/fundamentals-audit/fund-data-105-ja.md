## fund-data-105
- locale: ja
- revision: 4
- correct: A
- asset SHA: f5942b588f0c6700a6a7382c4caf4e76f6cf3c641570dac6d76a87e92b948294
- question SHA: 60080eae2c73ac817ca44bf6a3e8718b8e092bcfa74dd5f5292fa6992d3472b7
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "実行ロールのIAMポリシーで許可したので、現在の設定で対象キーを使って復号できる。",
      "explanation": "対象キーのキーポリシーはIAMを使った許可を有効にしておらず、直接許可もグラントもありません。IAMポリシーの許可だけでは復号できません。"
    },
    {
      "id": "B",
      "text": "許可をIAMポリシーで管理する場合、対象キーのキーポリシーでアカウントのIAMポリシーを使った許可を有効にする。",
      "explanation": "キーポリシーがそのアカウントのIAMポリシーによる許可を認めて初めて、ロールのIAMポリシーによる対象キーへの許可を使えます。"
    },
    {
      "id": "C",
      "text": "キーポリシーがIAMによる許可を有効にし、実行ロールに対象キーでのkms:Decryptが許可され、明示的な拒否もなければ、グラントを発行せずに復号できる。",
      "explanation": "同じアカウントで対象キーへの操作をIAMで許可する方法が成立し、別のポリシーで拒否されていなければ、グラントを追加する必要はありません。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-105",
  "objectiveId": "kms",
  "prompt": "注文処理の運用担当者は、実行ロールのIAMポリシーに、同じAWSアカウントのカスタマーマネージドKMSキーでのkms:Decryptを許可しました。対象キーのキーポリシーはIAMポリシーによる許可を有効にしておらず、実行ロールを直接許可する設定もグラントもありません。この状態について誤っている説明を1つ選んでください。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS KMS key policies",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "KMSの認可",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

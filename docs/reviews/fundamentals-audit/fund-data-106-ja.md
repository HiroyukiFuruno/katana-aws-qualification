## fund-data-106
- locale: ja
- revision: 3
- correct: A,C
- asset SHA: f5942b588f0c6700a6a7382c4caf4e76f6cf3c641570dac6d76a87e92b948294
- question SHA: ad8c458512989fde4fa2083f73a9f60c5768553ca0c7709c90e25f7bb2aedcc5
- source URLs: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- AWS URL: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- display URL: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- display sources: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html=>https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret ARN/key ARNを変えてもGetSecretValueとkms:Decryptを対象resource限定する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "実行ロールのIAMポリシーで、対象のKMSキーのARNに対してkms:Decryptを許可する。",
      "explanation": "シークレットを取得する許可とは別に、実行ロールが対象キーで復号できるようにします。"
    },
    {
      "id": "B",
      "text": "実行ロールのIAMポリシーで、アカウントにあるすべてのKMSキーに対してkms:*を許可する。",
      "explanation": "必要なのは、指定したキーによる復号です。すべてのキーと操作への許可は必要な範囲を超えます。"
    },
    {
      "id": "C",
      "text": "対象キーのキーポリシーで、アカウントのIAMポリシーによる使用許可が有効になっていることを確認する。",
      "explanation": "キーポリシーがIAMによる許可に対応していれば、実行ロールのIAMポリシーで対象キーへの復号を許可できます。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-data-106",
  "objectiveId": "kms",
  "prompt": "注文アプリケーションの担当者は、実行ロールからAWS Secrets Managerのデータベース認証情報を取得できるようにします。シークレットは同じアカウントのカスタマーマネージドKMSキーで暗号化されています。取得をシークレットのARNに限定したうえで、復号権限をIAMポリシーで付ける際に必要な対応を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS KMS key access and permissions",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html"
  },
  "title": "最小権限",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

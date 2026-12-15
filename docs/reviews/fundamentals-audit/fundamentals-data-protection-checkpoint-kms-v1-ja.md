## fundamentals.data-protection.checkpoint.kms.v1
- locale: ja
- revision: 3
- correct: C
- asset SHA: f5942b588f0c6700a6a7382c4caf4e76f6cf3c641570dac6d76a87e92b948294
- question SHA: 64bb02bd94d1acbf69cd087779901e4c6291adcbb39e9462f0425d7ae4a55f3e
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.kms.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "KMSキーと利用権限を分けて確認する",
  "prompt": "運用担当者は、請求書アプリケーションの実行ロールが、同じAWSアカウントにあるSSE-KMSで暗号化されたAmazon S3オブジェクトを読み取れない原因を調査しています。S3の読み取りとAWS KMSの復号のどちらで権限が不足しているかを切り分けるには、何を確認しますか。1つ選んでください。",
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
      "text": "アプリケーションが使うKMSキーのARNを確認し、キーを識別できれば復号も許可されたと判断する。",
      "explanation": "ARNはキーの識別子です。ARNを知っていても、実行ロールに復号が許可されるわけではありません。"
    },
    {
      "id": "B",
      "text": "S3バケットで実行ロールに読み取りを許可すれば、AWS KMSの復号権限も付与されたと判断する。",
      "explanation": "S3での読み取り許可とKMSキーでの復号許可は別です。バケットで読み取りを許可しても、KMSの許可は付与されません。"
    },
    {
      "id": "C",
      "text": "実行ロールが対象オブジェクトに対しs3:GetObjectを実行できるかと、対象キーでkms:Decryptを実行できるかを別々に確認する。",
      "explanation": "S3の許可と拒否を確認し、KMSではキーポリシーによる直接許可、IAMに委任した許可、グラントなど、構成で使っている経路を確認します。"
    },
    {
      "id": "D",
      "text": "AWS KMSで復号が許可されていれば、S3側のオブジェクト読み取り権限は確認しない。",
      "explanation": "復号が許可されていても、対象オブジェクトをS3から取得する許可がなければ読み取れません。"
    }
  ],
  "source": {
    "label": "AWS KMS key policies",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "learning": {
    "reason": "データとキーの認可境界を確認できます。",
    "concept": "KMS権限"
  }
}
```

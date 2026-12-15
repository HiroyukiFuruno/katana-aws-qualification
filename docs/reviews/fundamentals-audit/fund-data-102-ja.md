## fund-data-102
- locale: ja
- revision: 2
- correct: A
- asset SHA: f5942b588f0c6700a6a7382c4caf4e76f6cf3c641570dac6d76a87e92b948294
- question SHA: 907e4f8a4fc2f2424f3a1960422adcef1567a3ffad45b7b9e9bb6b7fe05c2861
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "HTTPSを使っていることを確認すれば、指定のKMSキーで保存したと判断できる。",
      "explanation": "HTTPSで保護できるのは通信です。S3へ保存したオブジェクトの暗号化方式とキーを別に確認します。"
    },
    {
      "id": "B",
      "text": "保存した請求書の暗号化方式がSSE-KMSで、キーが組織指定のものか確認する。",
      "explanation": "保存されたオブジェクトがデータ保護の要件に合うか確認できます。"
    },
    {
      "id": "C",
      "text": "アプリケーションが書き込みに使用する実行ロールに、対象のKMSキーを利用するための権限があるか確認する。",
      "explanation": "S3への書き込みを許可する権限に加え、SSE-KMSに必要なキー利用権限も確認します。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-102",
  "objectiveId": "encryption",
  "prompt": "Web担当者は、HTTPSで受け取った請求書をS3に保存します。組織は保存した請求書に指定のKMSキーを使うよう定めています。この要件を確認する際の判断として誤っているものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "encryption",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon S3 SSE-KMS",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html"
  },
  "title": "保存時の保護",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

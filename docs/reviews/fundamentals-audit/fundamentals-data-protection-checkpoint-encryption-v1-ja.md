## fundamentals.data-protection.checkpoint.encryption.v1
- locale: ja
- revision: 3
- correct: A
- asset SHA: f5942b588f0c6700a6a7382c4caf4e76f6cf3c641570dac6d76a87e92b948294
- question SHA: 7119d4fe80fb7cb2d008a4a8e5712c0a38b7a5b2e2d007e8dd9480dda2ffa87f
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.encryption.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "転送中と保存時を分けて保護する",
  "prompt": "注文システムの開発担当者は、利用者がブラウザから注文APIに送信した請求書を、注文APIからAmazon S3へ保存します。組織はブラウザからAPI、APIからS3までの両区間にHTTPSを求め、S3に保存するオブジェクトには指定のKMSキーによるSSE-KMSを求めています。両方の要件を確認する方法を1つ選んでください。",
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
      "text": "両区間で実際にHTTPSを使ったことを確認し、S3オブジェクトにSSE-KMSと指定のKMSキーが適用されたことを確認する。",
      "explanation": "通信の暗号化は二つの区間で、保存時の暗号化はS3オブジェクトの方式とキーで確認します。"
    },
    {
      "id": "B",
      "text": "ブラウザから注文APIまでのHTTPSと、S3オブジェクトに指定のKMSキーが適用されたことを確認する。",
      "explanation": "注文APIからS3への通信がHTTPSか確認していません。S3に暗号化して保存しても、その前の通信を暗号化できるわけではありません。"
    },
    {
      "id": "C",
      "text": "両区間のHTTPSを確認し、S3の標準暗号化でオブジェクトが保護されていれば十分と判断する。",
      "explanation": "S3の標準暗号化に使われるSSE-S3の設定から、指定のKMSキーが適用されたことは分かりません。"
    },
    {
      "id": "D",
      "text": "両区間のHTTPSと、S3オブジェクトがSSE-KMSで暗号化されていることを確認し、使われたキーは調べない。",
      "explanation": "SSE-KMSでも、実際に使われたのが組織が指定したキーかを確かめる必要があります。"
    }
  ],
  "source": {
    "label": "Amazon S3 default encryption",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html"
  },
  "learning": {
    "reason": "通信と保存は別の境界です。",
    "concept": "転送中と保存時"
  }
}
```

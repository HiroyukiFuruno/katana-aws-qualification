## fund-data-103
- locale: ja
- revision: 3
- correct: A,C
- asset SHA: f5942b588f0c6700a6a7382c4caf4e76f6cf3c641570dac6d76a87e92b948294
- question SHA: 2d3ab30286305eb1232a11e4eb5a6f61a4149ad2ab72d6cf38386b48243ae8c8
- source URLs: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html|https://docs.aws.amazon.com/IAM/latest/UserGuide/data-protection.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html|https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
- AWS URL: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html
- display URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
- display sources: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html=>https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
- AWS reachability: original URL resolves via PR304 global/locale alias; supplemental URLs HTTP 200; redirect:error verified
- display resolver: original URL is retained; ja resolver displays https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/encryption-best-practices/welcome.html, while non-ja resolver displays https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html; supplemental IAM/S3 sources are recorded separately.
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。元source provenanceを保持し、ja表示先・非jaの英語encryption-best-practices表示先・IAM/S3補助URLの実表示先を区別して確認。直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: browser/API/S3の経路を変えても各TLS区間とSSE-KMS/key指定を別々に確認する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "ブラウザとAPIの間、およびAPIとS3の間の両方でTLSを使用していることを確かめる。",
      "explanation": "利用者からAPIまでと、APIからS3までの二つの区間を確認すると、通信中の保護を検証できます。"
    },
    {
      "id": "B",
      "text": "APIがS3へ書き込みに成功していれば、その通信ではTLSを使っていると判断する。",
      "explanation": "書き込みの成否だけでは、実際に使用した通信の暗号化方式は分かりません。"
    },
    {
      "id": "C",
      "text": "保存したS3オブジェクトがSSE-KMSで暗号化され、指定のKMSキーが使われていることを確かめる。",
      "explanation": "保存時の要件は、S3オブジェクトに適用された暗号化方式とキーの両方を確認します。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-data-103",
  "objectiveId": "encryption",
  "prompt": "注文システムのセキュリティ担当者は、ブラウザから注文APIへ送った住所が、注文APIからS3へ保存されるまでの保護を検証しています。組織の要件は、通信中の暗号化と、S3の保存時に指定のKMSキーを使うことです。確認すべきことを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "encryption",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS data protection",
    "url": "https://docs.aws.amazon.com/security/latest/userguide/data-protection.html"
  },
  "title": "保護境界の整理",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

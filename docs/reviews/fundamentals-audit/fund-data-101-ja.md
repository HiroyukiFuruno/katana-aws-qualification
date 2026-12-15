## fund-data-101
- locale: ja
- revision: 2
- correct: A
- asset SHA: f5942b588f0c6700a6a7382c4caf4e76f6cf3c641570dac6d76a87e92b948294
- question SHA: 8528318194c8e5e023c78af9fec1956e33b2e169b63cfbbaf326ff7f70e7b80e
- source URLs: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html|https://docs.aws.amazon.com/IAM/latest/UserGuide/data-protection.html|https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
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
- condition-change: 条件変更: HTTPS区間をAPI→S3へ変えても各TLS区間を別確認し、保存時暗号化はSSE-KMS等を別に検証する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "HTTPS/TLSを使う",
      "explanation": "HTTPS/TLSは移動中のデータを保護します。"
    },
    {
      "id": "B",
      "text": "S3の保存時暗号化だけを有効にする",
      "explanation": "保存先だけではAPIまでの経路を保護しません。"
    },
    {
      "id": "C",
      "text": "KMSキーの名前をログへ出す",
      "explanation": "キー情報を表示しても通信は暗号化されません。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-101",
  "objectiveId": "encryption",
  "prompt": "Web担当者は、顧客情報をブラウザから注文APIに送るとき、通信経路上の第三者が内容を読み取れないようにしたいと考えています。この要件に直接対応する設定を1つ選んでください。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "encryption",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS data protection",
    "url": "https://docs.aws.amazon.com/security/latest/userguide/data-protection.html"
  },
  "title": "転送中の保護",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

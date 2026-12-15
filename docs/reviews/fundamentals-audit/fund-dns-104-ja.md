## fund-dns-104
- locale: ja
- revision: 3
- correct: B
- asset SHA: f7870f5bc283cfe8e05ed08195d97109e1ef935879699f6d1af0646b3b89cf83
- question SHA: ccbe9a46b9f83d63ad171e5e1d7e9b3978fd140ea0442d3ced81083ef9d11b30
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html=>https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: endpointを変えてもDNS nameとIP直書きの運用差を確認する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "TTLを0にして証明書を発行する",
      "explanation": "TTLは証明書の名前一致を直しません。"
    },
    {
      "id": "B",
      "text": "接続先証明書の名前・有効期限・CloudFront側の設定を確認する",
      "explanation": "DNSとTLSの責務を分けて調査できます。"
    },
    {
      "id": "C",
      "text": "AレコードをMXへ変更する",
      "explanation": "メール用レコードは証明書問題を解決しません。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-dns-104",
  "objectiveId": "boundary",
  "prompt": "Web担当者は、Webサイトの名前が意図したCloudFrontディストリビューションに解決されることを確認しましたが、ブラウザにHTTPS証明書のエラーが表示されます。次に確認する設定を1つ選んでください。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "boundary",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53 supported DNS record types",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
  },
  "title": "レコードとTLS",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

## fundamentals.domain-dns.checkpoint.boundary.v1
- locale: ja
- revision: 2
- correct: D
- asset SHA: f7870f5bc283cfe8e05ed08195d97109e1ef935879699f6d1af0646b3b89cf83
- question SHA: 789dae43cb23f9c9716664a186b9cfd0b42284a32d4cbd3708a5279e7a1ec46d
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。 AWS CloudFront CNAME/HTTPS補助資料で証明書名・期限/HTTPS要件の直接事実を確認し、DNS/TLS診断の設問適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: DNS成功後のTLS/証明書条件を変えてもDNS層と証明書層を分離して診断する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.boundary.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "名前解決と接続後の障害を切り分ける",
  "prompt": "運用担当者は、digで注文サイトが想定したIPアドレスに解決されることを確認しました。ブラウザはHTTPS接続で証明書エラーを表示します。次の切り分け方を1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "boundary",
  "sectionId": "boundary",
  "application": "integrate",
  "correct": [
    "D"
  ],
  "choices": [
    {
      "id": "A",
      "text": "DNSレコードを削除する",
      "explanation": "名前解決を壊します。"
    },
    {
      "id": "B",
      "text": "TTLを短くする",
      "explanation": "既存の証明書エラーを直しません。"
    },
    {
      "id": "C",
      "text": "Route 53を停止する",
      "explanation": "DNS以外の問題を切り分けられません。"
    },
    {
      "id": "D",
      "text": "接続先が提示する証明書の名前・期限・TLS設定を確認する",
      "explanation": "DNS成功後のTLS責務を検証できます。"
    }
  ],
  "source": {
    "label": "Route 53 health checks and routing",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
  },
  "learning": {
    "reason": "DNS成功後のTLS責務を検証できます。",
    "concept": "DNSとTLS"
  }
}
```

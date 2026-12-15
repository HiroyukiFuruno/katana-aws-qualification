## fund-dns-109
- locale: ja
- revision: 2
- correct: B,C
- asset SHA: f7870f5bc283cfe8e05ed08195d97109e1ef935879699f6d1af0646b3b89cf83
- question SHA: 8a837edf261e00f1fa951cfdc6174e691844d78437d9b697ad3b2fd5479a7775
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: routing policyを変えても weighted/latency/failoverの選択条件を分離する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "DNSが正常なのでTLSも正常と扱う",
      "explanation": "DNS応答と証明書検証は別です。"
    },
    {
      "id": "B",
      "text": "ヘルスチェックの要求内容と監視条件を確認する",
      "explanation": "ヘルスチェックが何を確認しているかを特定します。"
    },
    {
      "id": "C",
      "text": "ヘルスチェック条件と証明書名・期限・TLS設定を別々に確認する",
      "explanation": "監視とTLSの責務を切り分けられます。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-109",
  "objectiveId": "boundary",
  "prompt": "Route 53 ヘルスチェックが正常でも利用者がTLSエラーになります。確認すべきものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "boundary",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53 health checks and routing",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
  },
  "title": "ヘルスチェックの範囲",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

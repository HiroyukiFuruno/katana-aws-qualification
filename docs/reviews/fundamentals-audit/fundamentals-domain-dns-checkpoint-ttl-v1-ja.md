## fundamentals.domain-dns.checkpoint.ttl.v1
- locale: ja
- revision: 2
- correct: B
- asset SHA: f7870f5bc283cfe8e05ed08195d97109e1ef935879699f6d1af0646b3b89cf83
- question SHA: 14b59b3e5ef44df12287f107ad8737997d4341bdf38f8b11802988b458ee2d51
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: TTLを変えてもcache残存と変更反映遅延を考慮する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.ttl.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "TTLはキャッシュが応答を保持できる時間",
  "prompt": "DNS担当者が接続先を切り替えたあと、一部の利用者は古いIPアドレスに接続しています。この時点でTTLを短くしても、古い応答がすぐになくならない理由を1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "ttl",
  "sectionId": "ttl",
  "application": "apply",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Route 53は変更を拒否している",
      "explanation": "変更拒否とは限りません。"
    },
    {
      "id": "B",
      "text": "resolverが旧TTLに従って既存の応答をキャッシュしている",
      "explanation": "既存キャッシュは旧TTLが切れるまで残ります。"
    },
    {
      "id": "C",
      "text": "Aレコードは変更できない",
      "explanation": "Aレコードも変更できます。"
    },
    {
      "id": "D",
      "text": "TLS証明書がDNSを固定する",
      "explanation": "TLSとDNSキャッシュは別です。"
    }
  ],
  "source": {
    "label": "Route 53 DNS settings not in effect",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
  },
  "learning": {
    "reason": "既存キャッシュは旧TTLが切れるまで残ります。",
    "concept": "TTLの切替影響"
  }
}
```

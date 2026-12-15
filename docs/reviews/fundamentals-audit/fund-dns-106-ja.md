## fund-dns-106
- locale: ja
- revision: 3
- correct: B,C
- asset SHA: f7870f5bc283cfe8e05ed08195d97109e1ef935879699f6d1af0646b3b89cf83
- question SHA: 2167534ac826ba55ca98726fcebf23ce22eab838c8be15d1da0a02badd4b0172
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: resolver構成を変えてもDNS best practiceの冗長性・監視・権限分離を確認する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "切替直後にTTLだけ短くする",
      "explanation": "旧TTLのキャッシュは残ります。"
    },
    {
      "id": "B",
      "text": "切替後も、旧接続先のDNS応答がキャッシュの有効期限を迎えるまで、旧接続先を稼働させる。",
      "explanation": "旧応答を使う利用者が接続を継続できるようにします。"
    },
    {
      "id": "C",
      "text": "切替前に現在のTTLを確認して短くし、以前の長いTTLで保存されたキャッシュが期限切れになるまで待つ。",
      "explanation": "先に TTL を短くしても、古い TTL で保存されたキャッシュの期限はその場では変わりません。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-106",
  "objectiveId": "ttl",
  "prompt": "販売サイトの運用担当者は、翌日にRoute 53のDNSレコードを変更して新しい接続先へ切り替えます。旧接続先のDNS応答をキャッシュしている利用者の接続も維持したいと考えています。切替計画として正しいものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53 DNS best practices",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "切替前のTTL",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

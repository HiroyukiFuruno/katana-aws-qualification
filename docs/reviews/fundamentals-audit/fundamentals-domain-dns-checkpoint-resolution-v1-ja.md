## fundamentals.domain-dns.checkpoint.resolution.v1
- locale: ja
- revision: 2
- correct: A
- asset SHA: f7870f5bc283cfe8e05ed08195d97109e1ef935879699f6d1af0646b3b89cf83
- question SHA: 3511461710ff32e8eb404cf69f2cfdc9b4c5df80ea853a41f26eb45e9723d620
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: query sourceを変えてもResolverの名前解決経路とauthoritative zoneを分ける。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.resolution.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "DNSがドメイン名に対応するレコードを返すまで",
  "prompt": "ネットワーク担当者が、VPC内のEC2で internal.example.com を名前解決できない原因を調べています。最初に確認する情報を1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "resolution",
  "sectionId": "resolution",
  "application": "apply",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "問い合わせ元VPCとプライベートホストゾーンの関連付け、レコード名を確認する",
      "explanation": "Resolverの参照範囲と対象名を確認できます。"
    },
    {
      "id": "B",
      "text": "証明書を再発行する",
      "explanation": "DNS解決前の問題には直接関係しません。"
    },
    {
      "id": "C",
      "text": "TTLを0にする",
      "explanation": "関連付けやレコード欠落を直しません。"
    },
    {
      "id": "D",
      "text": "public zoneへ同じレコードを無条件で追加する",
      "explanation": "private名前の設計境界を変えてしまいます。"
    }
  ],
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "learning": {
    "reason": "Resolverの参照範囲と対象名を確認できます。",
    "concept": "private DNSの解決"
  }
}
```

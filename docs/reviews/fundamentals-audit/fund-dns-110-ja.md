## fund-dns-110
- locale: ja
- revision: 2
- correct: A,C
- asset SHA: f7870f5bc283cfe8e05ed08195d97109e1ef935879699f6d1af0646b3b89cf83
- question SHA: 5a046bac3ae1bdb692e9ef61de560484708bb689e3b6d84cae8f3e989aeec27f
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: VPCを変えても Resolver rules/endpoint と public DNS delegationを別に評価する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "private zoneを全インターネットへ公開する",
      "explanation": "private zoneの目的に反します。"
    },
    {
      "id": "B",
      "text": "外部利用者向けのpublic zoneを維持する",
      "explanation": "外部利用者の名前解決を継続できます。"
    },
    {
      "id": "C",
      "text": "全クライアントへIPを固定する",
      "explanation": "名前解決による管理を失います。"
    },
    {
      "id": "D",
      "text": "プライベートホストゾーンのVPC関連付けと、VPC内外で期待する応答を確認する",
      "explanation": "問い合わせ範囲を分けて設計できます。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-dns-110",
  "objectiveId": "resolution",
  "prompt": "同じ名前のパブリックホストゾーンとプライベートホストゾーンがあり、VPC内だけ別の接続先を返したい。誤った設計を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "title": "公開境界",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

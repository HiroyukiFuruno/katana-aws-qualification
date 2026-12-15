## fund-dns-002
- locale: ja
- revision: 3
- correct: A,C
- asset SHA: f7870f5bc283cfe8e05ed08195d97109e1ef935879699f6d1af0646b3b89cf83
- question SHA: 42078118830c9c2fb4fba550ffc02c242b6b2f81c952dc4c8853037429f7e63d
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
- condition-change: 条件変更: VPCやendpointを変えてもResolver inbound/outboundの経路と名前解決方向を確認する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "プライベートホストゾーンを全インターネットから解決できるようにする",
      "explanation": "プライベートホストゾーンは関連付けたVPC内の名前解決に使います。"
    },
    {
      "id": "B",
      "text": "問い合わせ元VPCとプライベートホストゾーンの関連付け、レコード名を確認する",
      "explanation": "Resolverが参照できるzoneと名前を確認できます。"
    },
    {
      "id": "C",
      "text": "DNSを使わずIPを全設定へ書く",
      "explanation": "運用変更と切り分けを困難にします。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-dns-002",
  "objectiveId": "resolution",
  "prompt": "ネットワーク担当者が、VPC内のEC2からRoute 53のプライベートホストゾーンに登録した名前を解決できる構成を検討しています。次のうち誤った構成を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "title": "VPCの名前解決",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

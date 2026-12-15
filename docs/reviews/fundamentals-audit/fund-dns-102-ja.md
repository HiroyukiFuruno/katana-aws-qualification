## fund-dns-102
- locale: ja
- revision: 2
- correct: A
- asset SHA: f7870f5bc283cfe8e05ed08195d97109e1ef935879699f6d1af0646b3b89cf83
- question SHA: 702593c1cf644ed85425c7c9ced6809a0502a3675dcd22c5181837c34d7296b7
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: AWS resourceを変えてもaliasと非aliasのtarget/zone apex制約を分ける。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "ホストゾーンの頂点に、CloudFrontのドメイン名を指すCNAMEレコードを作る。",
      "explanation": "通常のCNAMEレコードはホストゾーンの頂点には作れません。CloudFrontへ向ける場合はエイリアスを使います。"
    },
    {
      "id": "B",
      "text": "IPv4向けに、CloudFrontディストリビューションを指すエイリアスAレコードを作る。",
      "explanation": "Route 53のエイリアスAレコードで、ホストゾーンの頂点からCloudFrontへ向けられます。"
    },
    {
      "id": "C",
      "text": "IPv6向けに、CloudFrontディストリビューションを指すエイリアスAAAAレコードを作る。",
      "explanation": "IPv6も提供する場合は、Aレコードとは別にエイリアスAAAAレコードを設定します。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-102",
  "objectiveId": "records",
  "prompt": "DNS担当者は、ホストゾーンの頂点の example.com を、IPv6が有効なCloudFrontディストリビューションへ向けます。ディストリビューション側の代替ドメイン名と証明書は設定済みです。Route 53の設定として誤っているものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "records",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Choosing alias and non-alias records",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
  },
  "title": "エイリアスとCNAME",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

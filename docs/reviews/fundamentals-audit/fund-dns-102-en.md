## fund-dns-102
- locale: en
- revision: 2
- correct: A
- asset SHA: 0e9b2e4f5d1ec1a410e0b675f2235aab998e30ed8788e09b51566d3dff6bfaaa
- question SHA: 7dbf36e8cc1078903b976a6291241610c89b3104c59abe0ef5051f60d2d3a977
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Create a CNAME record at the hosted zone apex that points to the CloudFront domain name.",
      "explanation": "A standard CNAME record cannot be created at the hosted zone apex. Use an alias when pointing to CloudFront."
    },
    {
      "id": "B",
      "text": "For IPv4, create an alias A record that points to the CloudFront distribution.",
      "explanation": "A Route 53 alias A record can point from the hosted zone apex to CloudFront."
    },
    {
      "id": "C",
      "text": "For IPv6, create an alias AAAA record that points to the CloudFront distribution.",
      "explanation": "When IPv6 is also provided, configure an alias AAAA record separately from the A record."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-102",
  "objectiveId": "records",
  "prompt": "A DNS administrator directs the apex of the hosted zone, example.com, to an IPv6-enabled CloudFront distribution. The alternate domain name and certificate are already configured on the distribution. Select one incorrect Route 53 configuration.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "records",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Choosing alias and non-alias records",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
  },
  "title": "Aliases and CNAME",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

## fundamentals.domain-dns.checkpoint.resolution.v1
- locale: en
- revision: 2
- correct: A
- asset SHA: 0e9b2e4f5d1ec1a410e0b675f2235aab998e30ed8788e09b51566d3dff6bfaaa
- question SHA: 7260578c387ba1164e9135a82c45a6ade77c37771e3b3a72270f04a5c94b25ce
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.resolution.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "Until DNS Returns the Record Corresponding to the Domain Name",
  "prompt": "A network administrator is investigating why internal.example.com cannot be resolved by an EC2 instance in the VPC. Select one piece of information to check first.",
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
      "text": "Check the association between the querying VPC and the private hosted zone, and check the record name",
      "explanation": "This verifies the Resolver's lookup scope and the target name."
    },
    {
      "id": "B",
      "text": "Reissue the certificate",
      "explanation": "This is not directly related to the problem before DNS resolution."
    },
    {
      "id": "C",
      "text": "Set the TTL to 0",
      "explanation": "This does not fix a missing association or record."
    },
    {
      "id": "D",
      "text": "Unconditionally add the same record to the public zone",
      "explanation": "This changes the design boundary for the private name."
    }
  ],
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "learning": {
    "reason": "This verifies the Resolver's lookup scope and the target name.",
    "concept": "Private DNS resolution"
  }
}
```

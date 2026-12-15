## fund-dns-105
- locale: en
- revision: 2
- correct: A
- asset SHA: 0e9b2e4f5d1ec1a410e0b675f2235aab998e30ed8788e09b51566d3dff6bfaaa
- question SHA: 823a7e5dfb06a49e554f461c2caf1fffe075154a04f8690f7aa8e10211add305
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: TTLや変更対象を変えても propagation/cache と設定誤りを区別する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "The resolver may be caching the old response according to the old TTL",
      "explanation": "Existing caches remain until the old TTL expires."
    },
    {
      "id": "B",
      "text": "A DNS change is always reflected immediately for all users",
      "explanation": "This ignores the resolver's cache."
    },
    {
      "id": "C",
      "text": "Changing the TTL immediately deletes existing caches",
      "explanation": "The TTL after the change does not clear existing caches."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-105",
  "objectiveId": "ttl",
  "prompt": "A DNS administrator changed the destination IP address for api.example.com. The authoritative DNS returns the new value, but some users still connect to the old IP address. Select one possible reason.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "ttl",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53 DNS settings not in effect",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
  },
  "title": "TTL and propagation",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

## fund-dns-106
- locale: zh-TW
- revision: 3
- correct: B,C
- asset SHA: 5849d11ae3f17deb69b4a94a0d77a9e749390543c0cf410c48ca99a4f13ff010
- question SHA: a36cfb45ffaaee6de3475c72fa8979034275f67796c9fe34112cca63dadf45ca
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "只在切換後立即縮短 TTL。",
      "explanation": "使用舊 TTL 的快取仍會保留。"
    },
    {
      "id": "B",
      "text": "切換後繼續讓舊連線目標運作，直到舊連線目標的 DNS 回應達到快取有效期限。",
      "explanation": "這樣可讓使用舊回應的使用者繼續維持連線。"
    },
    {
      "id": "C",
      "text": "在切換前確認目前的 TTL，將其縮短，並等待以先前較長 TTL 儲存的快取到期。",
      "explanation": "即使先縮短 TTL，也不會立即改變以舊 TTL 儲存之快取的到期時間。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-106",
  "objectiveId": "ttl",
  "prompt": "電商網站的營運團隊將在隔天變更 Route 53 DNS 記錄，切換至新的連線目標。他們也希望讓快取了舊連線目標 DNS 回應的使用者維持連線。請選出切換計畫中正確的兩項措施。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53 DNS 最佳實務",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "切換前的 TTL",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

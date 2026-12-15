## fundamentals.domain-dns.checkpoint.ttl.v1
- locale: ko
- revision: 2
- correct: B
- asset SHA: 6e9dc06e242a676c758723f1f95d43c0c3c7f99e828092c0908104b273331af2
- question SHA: af98ba7a436ee1eaa7336f0838326be93076add2a3d370a8fa8c595bcf3eb965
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.ttl.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "TTL은 캐시가 응답을 보존할 수 있는 시간입니다",
  "prompt": "DNS 관리자가 대상을 전환한 후에도 일부 사용자는 이전 IP 주소에 연결하고 있습니다. 이 시점에 TTL을 줄여도 이전 응답이 즉시 사라지지 않는 이유를 하나 선택하십시오.",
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
      "text": "Route 53이 변경을 거부하고 있다",
      "explanation": "변경이 거부되었다는 의미는 아닙니다."
    },
    {
      "id": "B",
      "text": "리졸버가 이전 TTL에 따라 기존 응답을 캐시하고 있다",
      "explanation": "기존 캐시는 이전 TTL이 만료될 때까지 유지됩니다."
    },
    {
      "id": "C",
      "text": "A 레코드는 변경할 수 없다",
      "explanation": "A 레코드도 변경할 수 있습니다."
    },
    {
      "id": "D",
      "text": "TLS 인증서가 DNS를 고정한다",
      "explanation": "TLS와 DNS 캐시는 별개의 문제입니다."
    }
  ],
  "source": {
    "label": "Route 53 DNS 설정이 적용되지 않음",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
  },
  "learning": {
    "reason": "기존 캐시는 이전 TTL이 만료될 때까지 유지됩니다.",
    "concept": "TTL 변경의 영향"
  }
}
```

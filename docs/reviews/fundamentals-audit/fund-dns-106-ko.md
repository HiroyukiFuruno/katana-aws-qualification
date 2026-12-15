## fund-dns-106
- locale: ko
- revision: 3
- correct: B,C
- asset SHA: 6e9dc06e242a676c758723f1f95d43c0c3c7f99e828092c0908104b273331af2
- question SHA: 7dd17516e8c3030fa700feab16c4d166e396523139c54374079fcd4cf37c744d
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "전환 직후에 TTL만 줄입니다.",
      "explanation": "이전 TTL을 사용하는 캐시는 남아 있습니다."
    },
    {
      "id": "B",
      "text": "전환 후에도 이전 대상의 DNS 응답이 캐시 유효 기간에 도달할 때까지 이전 대상을 계속 실행합니다.",
      "explanation": "이렇게 하면 이전 응답을 사용하는 사용자가 연결을 계속 유지할 수 있습니다."
    },
    {
      "id": "C",
      "text": "전환 전에 현재 TTL을 확인하여 줄이고, 이전의 긴 TTL로 저장된 캐시가 만료될 때까지 기다립니다.",
      "explanation": "TTL을 미리 줄여도 이전 TTL로 저장된 캐시의 만료 시간은 즉시 변경되지 않습니다."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-106",
  "objectiveId": "ttl",
  "prompt": "전자 상거래 사이트의 운영 담당자는 다음 날 Route 53 DNS 레코드를 변경하여 새로운 대상 연결로 전환합니다. 또한 이전 대상의 DNS 응답을 캐시하고 있는 사용자의 연결도 유지하려고 합니다. 전환 계획으로 올바른 두 가지를 선택하세요.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53 DNS 모범 사례",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "전환 전 TTL",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

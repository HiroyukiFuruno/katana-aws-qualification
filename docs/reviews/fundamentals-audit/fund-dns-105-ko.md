## fund-dns-105
- locale: ko
- revision: 2
- correct: A
- asset SHA: 6e9dc06e242a676c758723f1f95d43c0c3c7f99e828092c0908104b273331af2
- question SHA: e51261769601cf76510482fd57d3ecc113ef5ad17cbd6f4b34b85a8c2ea23d6a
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "리졸버가 이전 TTL에 따라 이전 응답을 캐시하고 있을 수 있습니다",
      "explanation": "기존 캐시는 이전 TTL이 만료될 때까지 유지됩니다."
    },
    {
      "id": "B",
      "text": "DNS 변경은 항상 모든 사용자에게 즉시 반영됩니다",
      "explanation": "이는 리졸버 캐시를 무시한 것입니다."
    },
    {
      "id": "C",
      "text": "TTL을 변경하면 기존 캐시가 즉시 삭제됩니다",
      "explanation": "변경 후 TTL은 기존 캐시를 삭제하지 않습니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-105",
  "objectiveId": "ttl",
  "prompt": "DNS 관리자가 api.example.com의 대상 IP 주소를 변경했습니다. 권한 있는 DNS는 새 값을 반환하지만 일부 사용자는 여전히 이전 IP 주소에 연결합니다. 가능한 이유를 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "ttl",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53 DNS 설정이 적용되지 않음",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
  },
  "title": "TTL과 전환",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

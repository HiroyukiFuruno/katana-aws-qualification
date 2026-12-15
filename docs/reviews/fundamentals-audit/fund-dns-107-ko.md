## fund-dns-107
- locale: ko
- revision: 3
- correct: A
- asset SHA: 6e9dc06e242a676c758723f1f95d43c0c3c7f99e828092c0908104b273331af2
- question SHA: c8063b32e9428e22dd6a0794679781102cf54750fc581db528ae92747d668013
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
- condition-change: 条件変更: domain/recordを変えても変更後の検証・rollback・cache影響を確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "권한 있는 DNS 서버는 300개의 쿼리에만 응답할 수 있습니다.",
      "explanation": "TTL은 캐시 수명을 초 단위로 나타냅니다. DNS 쿼리 수를 제한하지 않습니다."
    },
    {
      "id": "B",
      "text": "재귀 DNS 리졸버는 일반적으로 응답을 최대 300초 동안 캐시할 수 있습니다.",
      "explanation": "캐시된 응답이 만료되면 리졸버는 새 쿼리에 답하기 위해 필요할 때 레코드를 다시 가져옵니다."
    },
    {
      "id": "C",
      "text": "TTL은 웹 서버의 HTTP 응답 시간과 무관한 값입니다.",
      "explanation": "TTL은 DNS 응답을 캐시할 수 있는 시간을 지정합니다. 웹 서버가 HTTP 요청에 응답하는 속도를 나타내지 않습니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-107",
  "objectiveId": "ttl",
  "prompt": "사이트 운영자가 사이트 A 레코드의 TTL을 300으로 설정했습니다. 방문자가 사용하는 재귀 DNS 리졸버가 해당 레코드를 가져옵니다. TTL에 대한 설명으로 잘못된 것은 무엇입니까?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 DNS 모범 사례",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "TTL의 의미",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

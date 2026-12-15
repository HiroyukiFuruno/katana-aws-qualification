## fund-dns-108
- locale: ko
- revision: 2
- correct: B
- asset SHA: 6e9dc06e242a676c758723f1f95d43c0c3c7f99e828092c0908104b273331af2
- question SHA: fd1c7c7e729d487cd2731d067983e8443dd41a7a05b496f19a076f5c9050a590
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html=>https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: hosted zoneを変えても authoritative dataとresolver cacheを混同しない。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "CloudFront 오리진 설정을 확인하여 대상 호스트 이름, 프로토콜 및 포트가 올바른지 확인한다.",
      "explanation": "뷰어에서 CloudFront까지 요청이 도달했으므로 CloudFront에서 오리진으로의 연결 조건을 조사한다."
    },
    {
      "id": "B",
      "text": "뷰어가 사용하는 DNS 레코드를 다시 만들고 CloudFront에서 오리진으로의 통신은 조사하지 않는다.",
      "explanation": "뷰어가 사용하는 이름은 이미 성공적으로 확인되었습니다. 502의 원인을 조사하려면 CloudFront와 오리진 측의 응답을 확인해야 합니다."
    },
    {
      "id": "C",
      "text": "발생 시간과 요청 식별자를 기록한 다음 CloudFront의 응답과 오리진 측 기록을 대조한다.",
      "explanation": "해당 요청의 기록을 추적하면 요청이 대상에 도달했는지와 어느 쪽이 응답을 반환했는지를 좁혀 파악할 수 있습니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-dns-108",
  "objectiveId": "boundary",
  "prompt": "웹 운영 담당자는 주문 사이트의 호스트 이름이 예상대로 CloudFront로 확인되는 것을 확인했습니다. 브라우저는 CloudFront에서 HTTP 502를 받습니다. 이 단계에서 잘못된 조사 방침을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "boundary",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon Route 53 개념",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html"
  },
  "title": "DNS와 HTTP",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

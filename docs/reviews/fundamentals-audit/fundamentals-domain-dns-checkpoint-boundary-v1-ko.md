## fundamentals.domain-dns.checkpoint.boundary.v1
- locale: ko
- revision: 2
- correct: D
- asset SHA: 6e9dc06e242a676c758723f1f95d43c0c3c7f99e828092c0908104b273331af2
- question SHA: d3b2f129ae48d9e02ed959791ba107b04ed106f30ffe461acf5919716d2692d6
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。 AWS CloudFront CNAME/HTTPS補助資料で証明書名・期限/HTTPS要件の直接事実を確認し、DNS/TLS診断の設問適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: DNS成功後のTLS/証明書条件を変えてもDNS層と証明書層を分離して診断する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.boundary.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "이름 확인과 연결 후 장애 구분",
  "prompt": "운영 담당자는 dig를 사용하여 주문 사이트가 예상한 IP 주소로 확인되는 것을 확인했습니다. 브라우저는 HTTPS 연결에서 인증서 오류를 표시합니다. 다음으로 수행할 문제 해결 방법을 하나 선택하십시오.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "boundary",
  "sectionId": "boundary",
  "application": "integrate",
  "correct": [
    "D"
  ],
  "choices": [
    {
      "id": "A",
      "text": "DNS 레코드 삭제",
      "explanation": "이렇게 하면 이름 확인이 중단됩니다."
    },
    {
      "id": "B",
      "text": "TTL 단축",
      "explanation": "이렇게 해도 기존 인증서 오류는 해결되지 않습니다."
    },
    {
      "id": "C",
      "text": "Route 53 중지",
      "explanation": "이렇게 해도 DNS 외부의 문제를 격리할 수 없습니다."
    },
    {
      "id": "D",
      "text": "대상이 제시하는 인증서의 이름, 유효 기간 및 TLS 설정 확인",
      "explanation": "DNS 성공 후 TLS의 책임 범위를 검증할 수 있습니다."
    }
  ],
  "source": {
    "label": "Route 53 상태 확인 및 라우팅",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
  },
  "learning": {
    "reason": "DNS 성공 후 TLS의 책임 범위를 검증할 수 있습니다.",
    "concept": "DNS와 TLS"
  }
}
```

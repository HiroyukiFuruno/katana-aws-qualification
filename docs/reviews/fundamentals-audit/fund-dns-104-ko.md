## fund-dns-104
- locale: ko
- revision: 3
- correct: B
- asset SHA: 6e9dc06e242a676c758723f1f95d43c0c3c7f99e828092c0908104b273331af2
- question SHA: 432cc54f426375e59263c68b575bbad8f86dab532d9f55565cdb07c5cffe0fbc
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html=>https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: endpointを変えてもDNS nameとIP直書きの運用差を確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "TTL을 0으로 설정하고 인증서 발급",
      "explanation": "TTL은 인증서 이름 불일치 문제를 해결하지 않습니다."
    },
    {
      "id": "B",
      "text": "대상 인증서의 이름과 만료 날짜 및 CloudFront 측 설정 확인",
      "explanation": "이를 통해 DNS와 TLS의 책임을 나누어 조사할 수 있습니다."
    },
    {
      "id": "C",
      "text": "A 레코드를 MX 레코드로 변경",
      "explanation": "메일 레코드는 인증서 문제를 해결하지 않습니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-dns-104",
  "objectiveId": "boundary",
  "prompt": "웹 관리자는 웹 사이트 이름이 의도한 CloudFront 배포로 확인되는 것을 확인했지만 브라우저에 HTTPS 인증서 오류가 표시됩니다. 다음으로 확인할 설정을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "boundary",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53에서 지원되는 DNS 레코드 유형",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
  },
  "title": "레코드와 TLS",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

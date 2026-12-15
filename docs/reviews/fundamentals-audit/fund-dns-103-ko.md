## fund-dns-103
- locale: ko
- revision: 3
- correct: A
- asset SHA: 6e9dc06e242a676c758723f1f95d43c0c3c7f99e828092c0908104b273331af2
- question SHA: 282da8ad0033d2b93ba839bb032769ab941373d3861e45fce3132d2c95c5e804
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: routing targetを変えてもrecord valueとpolicyの組み合わせを確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "CNAME 레코드",
      "explanation": "CNAME은 다른 DNS 이름을 가리킵니다."
    },
    {
      "id": "B",
      "text": "AAAA 레코드",
      "explanation": "AAAA는 IPv6 주소를 가리킵니다."
    },
    {
      "id": "C",
      "text": "CAA 레코드",
      "explanation": "CAA는 인증서 발급자를 제어하는 데 사용됩니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-103",
  "objectiveId": "records",
  "prompt": "DNS 관리자는 하위 도메인 api.example.com을 다른 공급자가 관리하는 api.vendor.example.net의 별칭으로 지정하려고 합니다. 이 용도에 사용할 DNS 레코드를 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "records",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53에서 지원되는 DNS 레코드 유형",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
  },
  "title": "레코드 유형",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

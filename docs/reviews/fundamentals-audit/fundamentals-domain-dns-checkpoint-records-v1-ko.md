## fundamentals.domain-dns.checkpoint.records.v1
- locale: ko
- revision: 2
- correct: C
- asset SHA: 6e9dc06e242a676c758723f1f95d43c0c3c7f99e828092c0908104b273331af2
- question SHA: 0b9670969c844ae16dfae91562c9b308b1845f50bcefc1ee12a93822fc2d2d55
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: record typeを変えてもalias/non-aliasとzone apex制約を確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.records.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "대상에 맞는 DNS 레코드 선택",
  "prompt": "DNS 관리자는 Route 53 호스팅 영역의 정점인 example.com을 CloudFront 배포로 연결합니다. 사용할 레코드 구성을 하나 선택하십시오.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "records",
  "sectionId": "records",
  "application": "apply",
  "correct": [
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "CNAME",
      "explanation": "영역 정점에는 CNAME 레코드를 생성할 수 없습니다."
    },
    {
      "id": "B",
      "text": "MX",
      "explanation": "메일 전송 대상에 사용됩니다."
    },
    {
      "id": "C",
      "text": "별칭 A 또는 별칭 AAAA 레코드",
      "explanation": "별칭을 통해 지원되는 AWS 리소스로 연결할 수 있습니다."
    },
    {
      "id": "D",
      "text": "TXT",
      "explanation": "임의의 텍스트로 대상을 지정하는 데 사용되지 않습니다."
    }
  ],
  "source": {
    "label": "별칭 및 비별칭 레코드 선택",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
  },
  "learning": {
    "reason": "별칭을 통해 지원되는 AWS 리소스로 연결할 수 있습니다.",
    "concept": "레코드 선택"
  }
}
```

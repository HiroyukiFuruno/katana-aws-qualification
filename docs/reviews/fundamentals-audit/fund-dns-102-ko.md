## fund-dns-102
- locale: ko
- revision: 2
- correct: A
- asset SHA: 6e9dc06e242a676c758723f1f95d43c0c3c7f99e828092c0908104b273331af2
- question SHA: def138b6ea1138484f510627ceb0835247c895f5fe4637bf1f7b07284f572fda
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: AWS resourceを変えてもaliasと非aliasのtarget/zone apex制約を分ける。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "호스팅 영역 정점에 CloudFront 도메인 이름을 가리키는 CNAME 레코드를 생성한다.",
      "explanation": "일반 CNAME 레코드는 호스팅 영역 정점에 생성할 수 없습니다. CloudFront를 가리킬 때는 별칭을 사용합니다."
    },
    {
      "id": "B",
      "text": "IPv4용으로 CloudFront 배포를 가리키는 별칭 A 레코드를 생성한다.",
      "explanation": "Route 53 별칭 A 레코드를 사용하면 호스팅 영역 정점에서 CloudFront를 가리킬 수 있습니다."
    },
    {
      "id": "C",
      "text": "IPv6용으로 CloudFront 배포를 가리키는 별칭 AAAA 레코드를 생성한다.",
      "explanation": "IPv6도 제공하는 경우 A 레코드와 별도로 별칭 AAAA 레코드를 구성합니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-102",
  "objectiveId": "records",
  "prompt": "DNS 관리자는 호스팅 영역의 정점인 example.com을 IPv6가 활성화된 CloudFront 배포에 연결합니다. 배포의 대체 도메인 이름과 인증서는 이미 구성되어 있습니다. 잘못된 Route 53 구성을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "records",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "별칭 및 비별칭 레코드 선택",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
  },
  "title": "별칭과 CNAME",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

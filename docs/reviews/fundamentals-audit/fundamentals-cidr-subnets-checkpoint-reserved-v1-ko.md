## fundamentals.cidr-subnets.checkpoint.reserved.v1
- locale: ko
- revision: 2
- correct: A
- asset SHA: 983d5b009ef1790759f0516f091656150d1df5fe14f723337a8e8f52e78b8712
- question SHA: f56777be03bcd9a2944296701a82fef301553a94f00e5ce3c89fac2c701d058a
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CIDR/subnet sizing、VPC subnet basics、route table、security groupの直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。CIDR、subnet、route table、security groupの意味境界を保持。
- condition-change: 条件変更: CIDR/zone/routeを変えてもaddress range、subnet boundary、route target、stateful SGを分離して確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.reserved.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "AWS 예약 IP 주소를 제외하여 용량을 결정합니다",
  "prompt": "AWS IPv4 /28 서브넷을 사용합니다. 사용 가능한 주소 수에 대한 올바른 추정 하나를 선택하세요.",
  "choices": [
    {
      "id": "A",
      "text": "16개에서 예약된 주소 5개를 뺍니다",
      "explanation": "정답입니다."
    },
    {
      "id": "B",
      "text": "16개 주소를 모두 EC2에 할당합니다",
      "explanation": "예약된 IP 주소를 제외해야 합니다."
    },
    {
      "id": "C",
      "text": "예약된 주소 수는 라우팅 테이블 수로 결정됩니다",
      "explanation": "예약은 IPv4 서브넷의 규칙입니다."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "서브넷 CIDR 블록",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "reserved",
  "objectiveId": "reserved",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

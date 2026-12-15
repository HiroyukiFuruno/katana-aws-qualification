## fundamentals.cidr-subnets.checkpoint.public.v1
- locale: ko
- revision: 2
- correct: A
- asset SHA: 983d5b009ef1790759f0516f091656150d1df5fe14f723337a8e8f52e78b8712
- question SHA: 59a8dd00266a4d2e774793342fee4006950762b250dc25552ccb5a3686e7843c
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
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
  "id": "fundamentals.cidr-subnets.checkpoint.public.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "외부에서 연결할 수 있는 조건 확인",
  "prompt": "EC2에 퍼블릭 IPv4 주소가 있지만 서브넷의 라우팅 테이블에 IGW 경로가 없습니다. 올바른 판단을 하나 선택하세요.",
  "choices": [
    {
      "id": "A",
      "text": "퍼블릭 IPv4 주소만으로는 인터넷 연결 조건을 충족하지 못합니다.",
      "explanation": "정답입니다. IGW로 향하는 경로도 필요합니다."
    },
    {
      "id": "B",
      "text": "NACL만으로 경로를 만들 수 있습니다.",
      "explanation": "NACL은 허용 여부를 평가할 뿐 경로를 만들지는 않습니다."
    },
    {
      "id": "C",
      "text": "CIDR을 변경하면 IGW가 필요하지 않습니다.",
      "explanation": "외부 연결을 위해서는 적절한 게이트웨이 경로가 필요합니다."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "서브넷 라우팅 테이블",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "public",
  "objectiveId": "public",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

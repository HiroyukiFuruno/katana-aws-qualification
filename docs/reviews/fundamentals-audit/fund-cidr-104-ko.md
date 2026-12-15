## fund-cidr-104
- locale: ko
- revision: 3
- correct: A,B
- asset SHA: 983d5b009ef1790759f0516f091656150d1df5fe14f723337a8e8f52e78b8712
- question SHA: 02d386f21239b091b4b13c217b72d03d12e204dac03e3eb190ca07dacfe932b2
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html|https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html=>https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CIDR/subnet sizing、VPC subnet basics、route table、security groupの直接事実と設問適用推論を区別した。 AWS補助資料本文でsubnet sizing/IGW/security groupの直接事実を確認し、CIDR設計・route適用のシナリオ推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。CIDR、subnet、route table、security groupの意味境界を保持。
- condition-change: 条件変更: CIDR/zone/routeを変えてもaddress range、subnet boundary、route target、stateful SGを分離して確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "VPC CIDR 내에 완전히 포함된다",
      "explanation": "정답입니다."
    },
    {
      "id": "B",
      "text": "기존 서브넷과 겹치지 않는다",
      "explanation": "정답입니다."
    },
    {
      "id": "C",
      "text": "서브넷 이름이 기존 이름과 다르다",
      "explanation": "이름은 CIDR 중복을 해소하지 않습니다."
    },
    {
      "id": "D",
      "text": "별도의 라우팅 테이블을 사용한다",
      "explanation": "라우팅 테이블은 CIDR의 유효 여부를 결정하지 않습니다."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cidr-104",
  "objectiveId": "planning",
  "prompt": "네트워크 관리자가 기존 서브넷을 유지하면서 VPC에 다른 서브넷을 할당합니다. 후보 IPv4 CIDR이 충족해야 하는 조건을 두 개 선택하십시오.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "planning",
  "selectionPolarity": "correct",
  "source": {
    "label": "VPC 서브넷 기본 사항",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "계획 순서",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

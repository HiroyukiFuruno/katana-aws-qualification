## fundamentals.cidr-subnets.checkpoint.planning.v1
- locale: ko
- revision: 2
- correct: A
- asset SHA: 983d5b009ef1790759f0516f091656150d1df5fe14f723337a8e8f52e78b8712
- question SHA: f495632d028be93799488c09d3c55e2dc34f262a917e8cb53541821b8f962312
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。CIDR、subnet、route table、security groupの意味境界を保持。
- condition-change: 条件変更: CIDR/zone/routeを変えてもaddress range、subnet boundary、route target、stateful SGを分離して確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.planning.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "서브넷을 VPC 내에 유지하고 겹치지 않게 합니다",
  "prompt": "VPC 10.0.0.0/24를 10.0.0.0/25와 10.0.0.128/25로 나눕니다. 올바른 확인 하나를 선택하세요.",
  "choices": [
    {
      "id": "A",
      "text": "두 서브넷이 모두 VPC 내에 있고 서로 겹치지 않는지 확인합니다",
      "explanation": "정답입니다."
    },
    {
      "id": "B",
      "text": "라우팅 테이블 우선순위로 겹침을 해결합니다",
      "explanation": "서브넷 CIDR의 겹침은 허용되지 않습니다."
    },
    {
      "id": "C",
      "text": "이름만으로 포함 관계를 판단합니다",
      "explanation": "숫자 범위를 사용하여 확인합니다."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "VPC 서브넷 기본 사항",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "planning",
  "objectiveId": "planning",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

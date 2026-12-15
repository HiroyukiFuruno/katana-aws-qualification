## fund-cidr-102
- locale: ko
- revision: 2
- correct: B
- asset SHA: 983d5b009ef1790759f0516f091656150d1df5fe14f723337a8e8f52e78b8712
- question SHA: e53e9c9a286678e46325a6900e235a997ca5f8c649ec43ae394854bd9f18ede9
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
      "text": "후보 CIDR이 VPC CIDR 내에 있는지 확인한다",
      "explanation": "서브넷은 VPC 내에 포함되어야 합니다."
    },
    {
      "id": "B",
      "text": "AZ가 다르면 동일한 CIDR을 사용할 수 있다",
      "explanation": "정답입니다. 동일한 VPC 내의 서브넷 CIDR은 AZ와 관계없이 중복될 수 없습니다."
    },
    {
      "id": "C",
      "text": "시작 주소와 끝 주소를 비교하여 중복을 확인한다",
      "explanation": "숫자 범위로 확인합니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-102",
  "objectiveId": "planning",
  "prompt": "네트워크 관리자가 동일한 VPC의 두 가용 영역에 서브넷을 생성합니다. 각 서브넷에 IPv4 CIDR을 할당할 때 잘못된 항목을 하나 선택하십시오.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "planning",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "VPC 서브넷 기본 사항",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "중복 금지",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

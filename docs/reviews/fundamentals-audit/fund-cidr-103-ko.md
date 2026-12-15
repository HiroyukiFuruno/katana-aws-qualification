## fund-cidr-103
- locale: ko
- revision: 3
- correct: A,D
- asset SHA: 983d5b009ef1790759f0516f091656150d1df5fe14f723337a8e8f52e78b8712
- question SHA: 8b9d330e34df771d0ebd4505c14fa8ad4cb37ed32dd3ae37bb0ceb9933d9d419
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
      "text": "10.0.0.64/26",
      "explanation": "10.0.0.0/25에 포함되므로 기존 서브넷과 겹칩니다."
    },
    {
      "id": "B",
      "text": "10.0.0.128/26",
      "explanation": "기존 /25의 범위 밖에 있으며 VPC 범위 내에 포함됩니다."
    },
    {
      "id": "C",
      "text": "10.0.0.192/26",
      "explanation": "기존 /25의 범위 밖에 있으며 VPC 범위 내에 포함됩니다."
    },
    {
      "id": "D",
      "text": "10.0.1.0/26",
      "explanation": "VPC의 10.0.0.0/24 범위에 포함되지 않으므로 이 VPC에 할당할 수 없습니다."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cidr-103",
  "objectiveId": "planning",
  "prompt": "설계 담당자가 VPC IPv4 CIDR 10.0.0.0/24에 새 /26 서브넷을 추가합니다. 10.0.0.0/25는 이미 사용 중입니다. 추가 후보 중 잘못된 항목을 두 개 선택하십시오.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "planning",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "VPC 서브넷 기본 사항",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "추가 서브넷",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

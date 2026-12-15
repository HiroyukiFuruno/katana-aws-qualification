## fund-cidr-104
- locale: en
- revision: 3
- correct: A,B
- asset SHA: 471e78153671ec5fe0779dbf197f2444f85578deb4947875fa5ff692c62b75ec
- question SHA: 5a509ee5426009418abf390c2ea61f187914ed1bba4ed28db21debb22031ab5b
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "Be completely contained within the VPC CIDR",
      "explanation": "Correct."
    },
    {
      "id": "B",
      "text": "Not overlap with existing subnets",
      "explanation": "Correct."
    },
    {
      "id": "C",
      "text": "Have a subnet name different from existing names",
      "explanation": "A name does not eliminate CIDR overlap."
    },
    {
      "id": "D",
      "text": "Have a separate route table",
      "explanation": "A route table does not determine whether a CIDR is valid."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cidr-104",
  "objectiveId": "planning",
  "prompt": "A network administrator is assigning another subnet to a VPC while keeping the existing subnets. Select two conditions that the candidate IPv4 CIDR must satisfy.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "planning",
  "selectionPolarity": "correct",
  "source": {
    "label": "VPC subnet basics",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "Planning Order",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

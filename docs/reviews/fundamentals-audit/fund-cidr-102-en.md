## fund-cidr-102
- locale: en
- revision: 2
- correct: B
- asset SHA: 471e78153671ec5fe0779dbf197f2444f85578deb4947875fa5ff692c62b75ec
- question SHA: 4160deb4619b638364ef68350c26f8ac07768f605d77b3c70b5997b916075153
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
      "text": "Verify that the candidate CIDR is within the VPC CIDR",
      "explanation": "A subnet must be contained within the VPC."
    },
    {
      "id": "B",
      "text": "The same CIDR can be used if the AZs are different",
      "explanation": "Correct. Subnet CIDRs within the same VPC cannot overlap, regardless of the AZ."
    },
    {
      "id": "C",
      "text": "Compare the starting and ending addresses to check for overlap",
      "explanation": "Check the numeric ranges."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-102",
  "objectiveId": "planning",
  "prompt": "A network administrator is creating subnets in two Availability Zones of the same VPC. When assigning an IPv4 CIDR to each subnet, select one incorrect statement.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "planning",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "VPC subnet basics",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "No Overlap",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

## fundamentals.cidr-subnets.checkpoint.planning.v1
- locale: en
- revision: 2
- correct: A
- asset SHA: 471e78153671ec5fe0779dbf197f2444f85578deb4947875fa5ff692c62b75ec
- question SHA: 697aa387207c838d59e812227c651592553990386b2b6837985a691ac468fae5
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.planning.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "Keep subnets within the VPC and avoid overlap",
  "prompt": "Divide VPC 10.0.0.0/24 into 10.0.0.0/25 and 10.0.0.128/25. Select one correct verification.",
  "choices": [
    {
      "id": "A",
      "text": "Verify that both are within the VPC and do not overlap each other",
      "explanation": "Correct."
    },
    {
      "id": "B",
      "text": "Overlap is resolved by route table priority",
      "explanation": "Overlapping subnet CIDRs are not allowed."
    },
    {
      "id": "C",
      "text": "Determine containment by name alone",
      "explanation": "Verify using the numeric ranges."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "VPC subnet basics",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "planning",
  "objectiveId": "planning",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

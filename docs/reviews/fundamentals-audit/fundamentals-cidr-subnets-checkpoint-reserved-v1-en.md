## fundamentals.cidr-subnets.checkpoint.reserved.v1
- locale: en
- revision: 2
- correct: A
- asset SHA: 471e78153671ec5fe0779dbf197f2444f85578deb4947875fa5ff692c62b75ec
- question SHA: 29982715cf2e64a0192b09c07c8046c7af0558341a75160e5c223feeff742714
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.reserved.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "Determine capacity after subtracting AWS-reserved IP addresses",
  "prompt": "Use an AWS IPv4 /28 subnet. Select one correct estimate of the number of available addresses.",
  "choices": [
    {
      "id": "A",
      "text": "Subtract the 5 reserved addresses from 16",
      "explanation": "Correct."
    },
    {
      "id": "B",
      "text": "Assign all 16 addresses to EC2",
      "explanation": "Reserved IP addresses must be excluded."
    },
    {
      "id": "C",
      "text": "The number of reserved addresses is determined by the number of route tables",
      "explanation": "Reservations are a rule for IPv4 subnets."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Subnet CIDR blocks",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "reserved",
  "objectiveId": "reserved",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

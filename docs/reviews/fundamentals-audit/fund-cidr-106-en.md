## fund-cidr-106
- locale: en
- revision: 2
- correct: A,C
- asset SHA: 471e78153671ec5fe0779dbf197f2444f85578deb4947875fa5ff692c62b75ec
- question SHA: 7fd0c2baf61bd0f74abd294bf72b77a60bf4454ff7eff89ac93a0b1f5d14a5ce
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
      "text": "Add the AWS-reserved IPs to the required number and choose the CIDR",
      "explanation": "Correct. Base the decision on the number of usable addresses."
    },
    {
      "id": "B",
      "text": "Because /27 has 32 addresses, 50 can be used if the reserved addresses are ignored",
      "explanation": "There are not enough addresses even in the total."
    },
    {
      "id": "C",
      "text": "Check the 59 usable addresses in /26 and the available headroom",
      "explanation": "Correct."
    },
    {
      "id": "D",
      "text": "Exclude reserved IPs from the design because they are needed only during communication",
      "explanation": "They cannot be assigned, so they must be included in the plan."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-cidr-106",
  "objectiveId": "reserved",
  "prompt": "A platform engineer plans to use up to 50 IPv4 addresses in a subnet. The amount of future growth is uncertain. Select two actions to take before deciding on the size of the new subnet.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "correct",
  "source": {
    "label": "Subnet CIDR blocks",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Capacity Planning",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

## fundamentals.cidr-subnets.checkpoint.cidr.v1
- locale: en
- revision: 2
- correct: A
- asset SHA: 471e78153671ec5fe0779dbf197f2444f85578deb4947875fa5ff692c62b75ec
- question SHA: 9d278d3d7db98f936308679fb23fb215808ff47430135c4d39a5f5e3963bfa71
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
  "id": "fundamentals.cidr-subnets.checkpoint.cidr.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "Address ranges are determined by prefix length",
  "prompt": "Divide 10.0.0.0/24 into /26 subnets. Select one correct statement.",
  "choices": [
    {
      "id": "A",
      "text": "Each /26 has 64 addresses and can be placed contiguously",
      "explanation": "Correct."
    },
    {
      "id": "B",
      "text": "Each /26 has 256 addresses and overlaps",
      "explanation": "/26 has 64 addresses."
    },
    {
      "id": "C",
      "text": "Changing the prefix length does not change the address range.",
      "explanation": "It determines the length of the host portion."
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
  "sectionId": "cidr",
  "objectiveId": "cidr",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

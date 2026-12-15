## fund-cidr-101
- locale: en
- revision: 3
- correct: C
- asset SHA: 471e78153671ec5fe0779dbf197f2444f85578deb4947875fa5ff692c62b75ec
- question SHA: 06f31d2f2f01ae1a05717cada19d1aa226b16e0bd144ffc28c35b7ca01127b2e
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
      "text": "/24 represents 256 IPv4 addresses",
      "explanation": "It is 2 to the 8th power."
    },
    {
      "id": "B",
      "text": "/26 represents 64 IPv4 addresses",
      "explanation": "It is 2 to the 6th power."
    },
    {
      "id": "C",
      "text": "Two consecutive /26 blocks have the same range as /24",
      "explanation": "Two adjacent /26 blocks contain 128 addresses in total. This range corresponds to /25 and does not constitute the entire 256-address /24 range."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cidr-101",
  "objectiveId": "cidr",
  "prompt": "A designer assigned 10.0.0.0/26 and 10.0.0.64/26 within 10.0.0.0/24. When determining whether the remainder can be used for another subnet, select one incorrect statement about IPv4 CIDR.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Subnet CIDR blocks",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Calculating the Range",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

## fund-cidr-108
- locale: en
- revision: 2
- correct: A,B
- asset SHA: 471e78153671ec5fe0779dbf197f2444f85578deb4947875fa5ff692c62b75ec
- question SHA: 1e4426ed971146a365aeaf0ccbb19acc1b1c7d1b0386ad6c25014915fc759163
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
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
      "text": "The subnet route table has an outbound route to the IGW",
      "explanation": "Correct. The IGW is the route target."
    },
    {
      "id": "B",
      "text": "EC2 has a public IPv4 address or an Elastic IP",
      "explanation": "Correct. This is required for IPv4 reachability through the IGW."
    },
    {
      "id": "C",
      "text": "The subnet name is public",
      "explanation": "A name does not determine reachability."
    },
    {
      "id": "D",
      "text": "The CIDR is 10.0.0.0/24",
      "explanation": "The CIDR numbers alone do not determine public accessibility."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cidr-108",
  "objectiveId": "public",
  "prompt": "A web administrator accepts direct HTTPS connections over IPv4 from users on the internet to EC2. Application listening and communication permissions are already configured. Select two required address and routing conditions.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "correct",
  "source": {
    "label": "Subnet route tables",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "Public Access Requirements",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

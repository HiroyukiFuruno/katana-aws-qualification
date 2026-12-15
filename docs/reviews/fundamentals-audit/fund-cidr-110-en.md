## fund-cidr-110
- locale: en
- revision: 2
- correct: B,C
- asset SHA: 471e78153671ec5fe0779dbf197f2444f85578deb4947875fa5ff692c62b75ec
- question SHA: 4b7158260a357f1c6c3d4232a1e27327333a4261957cb45a3d152cde2f8554b6
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html|https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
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
      "text": "Place only the necessary entry points on public routes and design the outbound requirements of the other tiers separately",
      "explanation": "It is appropriate to limit the public entry points and consider outbound communication for internal tiers separately."
    },
    {
      "id": "B",
      "text": "A security group is unnecessary if an IGW route exists",
      "explanation": "Routing and communication permissions are separate conditions."
    },
    {
      "id": "C",
      "text": "The name private alone can prevent external access",
      "explanation": "Routes, addresses, and permissions must be checked."
    },
    {
      "id": "D",
      "text": "Provide public routes for the web tier and allow only the necessary internal communication for the database tier.",
      "explanation": "This limits direct user connections to the web tier and avoids exposing the database tier."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cidr-110",
  "objectiveId": "public",
  "prompt": "An architect is placing three tiers—a public web tier, an internal application tier, and a database tier—in a VPC. Only the web tier should accept direct connections from the internet. Select two incorrect judgments regarding this requirement.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Subnet route tables",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "Layer Exposure Scope",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

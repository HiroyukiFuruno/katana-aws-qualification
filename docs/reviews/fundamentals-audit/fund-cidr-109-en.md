## fund-cidr-109
- locale: en
- revision: 2
- correct: B,D
- asset SHA: 471e78153671ec5fe0779dbf197f2444f85578deb4947875fa5ff692c62b75ec
- question SHA: 59b4cc9f669e5dc42542d82f67fbe77f04ce266af473f77adcf6bef91e00fa52
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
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
      "text": "Check the IGW route in the relevant route table",
      "explanation": "This verifies the reachability conditions."
    },
    {
      "id": "B",
      "text": "Do not check the route table because the subnet name is public",
      "explanation": "Correct. The name is not evidence."
    },
    {
      "id": "C",
      "text": "Check permission for port 443 and the service listener",
      "explanation": "These are necessary conditions other than routing."
    },
    {
      "id": "D",
      "text": "Look only at the CIDR and do not check the port or listener",
      "explanation": "Correct. The CIDR alone does not satisfy the connection requirements."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cidr-109",
  "objectiveId": "public",
  "prompt": "An operations administrator is investigating why an internet user cannot connect via HTTPS to a web application on EC2 with a public IPv4 address. Select two incorrect investigation approaches.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC security group rules",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Investigating Inability to Access Publicly",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

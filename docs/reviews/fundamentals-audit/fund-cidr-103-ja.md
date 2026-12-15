## fund-cidr-103
- locale: ja
- revision: 3
- correct: A,D
- asset SHA: 2bbeb28aac2d47e5d5284a4229d0e8df585acc52574977f61ca354e77e0cbcdd
- question SHA: 9dad42257affecce367d06d7e5e47b09e6ce7c646d80e9a777e2e40afddaa51c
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "10.0.0.64/26",
      "explanation": "10.0.0.0/25に含まれるため、既存サブネットと重なります。"
    },
    {
      "id": "B",
      "text": "10.0.0.128/26",
      "explanation": "既存/25の外側でVPC内に収まります。"
    },
    {
      "id": "C",
      "text": "10.0.0.192/26",
      "explanation": "既存/25の外側でVPC内に収まります。"
    },
    {
      "id": "D",
      "text": "10.0.1.0/26",
      "explanation": "VPCの10.0.0.0/24に収まらないので、このVPCには割り当てられません。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cidr-103",
  "objectiveId": "planning",
  "prompt": "設計担当者は、VPCのIPv4 CIDR 10.0.0.0/24に新しい /26 サブネットを追加します。すでに10.0.0.0/25が使われています。追加先の候補として誤っているものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "planning",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "VPC subnet basics",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "追加サブネット",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

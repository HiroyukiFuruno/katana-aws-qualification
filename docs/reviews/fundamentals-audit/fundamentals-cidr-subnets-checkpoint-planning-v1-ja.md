## fundamentals.cidr-subnets.checkpoint.planning.v1
- locale: ja
- revision: 2
- correct: A
- asset SHA: 2bbeb28aac2d47e5d5284a4229d0e8df585acc52574977f61ca354e77e0cbcdd
- question SHA: 4e2a6f356edecea51e5e0c459460b36eaf494a0599b02e0f48541b8fa6dbed48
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.planning.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "サブネットはVPC内に収め、重複を作らない",
  "prompt": "VPC 10.0.0.0/24を10.0.0.0/25と10.0.0.128/25へ分ける。正しい確認を1つ選んでください。",
  "choices": [
    {
      "id": "A",
      "text": "両方がVPC内で、互いに重複しないことを確認する",
      "explanation": "正解です。"
    },
    {
      "id": "B",
      "text": "重複はルート表の優先順位で解消する",
      "explanation": "サブネットCIDRの重複は許容されません。"
    },
    {
      "id": "C",
      "text": "名前だけで包含を判断する",
      "explanation": "数値範囲で確認します。"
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

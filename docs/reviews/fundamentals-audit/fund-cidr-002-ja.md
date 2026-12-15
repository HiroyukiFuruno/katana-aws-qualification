## fund-cidr-002
- locale: ja
- revision: 3
- correct: B
- asset SHA: 2bbeb28aac2d47e5d5284a4229d0e8df585acc52574977f61ca354e77e0cbcdd
- question SHA: 631c12d6295b5eb3539781ab41a331c9d5495f1e9bc8365e8f9c866dfa260e6b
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "/25",
      "explanation": "/25は2等分です。"
    },
    {
      "id": "B",
      "text": "/26",
      "explanation": "正解です。64個ずつの4等分です。"
    },
    {
      "id": "C",
      "text": "/24",
      "explanation": "分割していません。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-002",
  "objectiveId": "cidr",
  "prompt": "設計担当者は、VPCに割り当てた10.0.0.0/24を、重ならない同じサイズの4つのサブネットにすべて分けたいと考えています。各サブネットのプレフィックス長として正しいものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "correct",
  "source": {
    "label": "Subnet CIDR blocks",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "4等分",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

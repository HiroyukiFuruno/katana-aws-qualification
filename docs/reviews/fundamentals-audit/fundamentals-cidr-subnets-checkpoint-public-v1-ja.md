## fundamentals.cidr-subnets.checkpoint.public.v1
- locale: ja
- revision: 2
- correct: A
- asset SHA: 2bbeb28aac2d47e5d5284a4229d0e8df585acc52574977f61ca354e77e0cbcdd
- question SHA: c45a171ea1bbaa2f398fa41bd08ee5faaf2c14f2a7ae0896fd26b57cf4868921
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.public.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "外部から接続できる条件を確かめる",
  "prompt": "EC2にパブリック IPv4 アドレスはあるが、サブネットのルート表にIGW経路がない。正しい判断を1つ選んでください。",
  "choices": [
    {
      "id": "A",
      "text": "パブリック IPv4 アドレスだけではインターネット到達条件を満たさない",
      "explanation": "正解です。IGWへのルートも必要です。"
    },
    {
      "id": "B",
      "text": "NACLだけで経路を作れる",
      "explanation": "NACLは許可を評価し、経路を作りません。"
    },
    {
      "id": "C",
      "text": "CIDRを変えればIGW不要になる",
      "explanation": "外部到達には適切なゲートウェイ経路が必要です。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Subnet route tables",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "public",
  "objectiveId": "public",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

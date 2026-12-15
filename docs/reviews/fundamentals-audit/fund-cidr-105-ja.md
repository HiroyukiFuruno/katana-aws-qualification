## fund-cidr-105
- locale: ja
- revision: 2
- correct: B
- asset SHA: 2bbeb28aac2d47e5d5284a4229d0e8df585acc52574977f61ca354e77e0cbcdd
- question SHA: b4dadb04536be3ef78a3d0bf2bc79b2cf8a5d1855ad347ce2b9cad9519308bcb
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
      "text": "64個",
      "explanation": "5個が予約されます。"
    },
    {
      "id": "B",
      "text": "59個",
      "explanation": "正解です。64個から予約5個を差し引きます。"
    },
    {
      "id": "C",
      "text": "60個",
      "explanation": "先頭4個と最後の1個を予約するため異なります。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-105",
  "objectiveId": "reserved",
  "prompt": "設計担当者が、AWSからアドレス範囲を割り当てた通常のIPv4 /26 サブネットを使います。AWSが予約するアドレスを除くと、リソースに割り当てられるIPv4アドレスは何個ですか。正しい数を1つ選んでください。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "correct",
  "source": {
    "label": "Subnet CIDR blocks",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "予約IP",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

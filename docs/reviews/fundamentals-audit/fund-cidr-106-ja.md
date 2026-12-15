## fund-cidr-106
- locale: ja
- revision: 2
- correct: A,C
- asset SHA: 2bbeb28aac2d47e5d5284a4229d0e8df585acc52574977f61ca354e77e0cbcdd
- question SHA: b77b6ce4ed1f054c1da98c84122d0761197c11adc00c9e45c0ef34f46e54f86a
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
      "text": "必要数へAWS予約IPを加えてCIDRを選ぶ",
      "explanation": "正解です。利用可能数で判断します。"
    },
    {
      "id": "B",
      "text": "/27は32個なので予約を無視すれば50個に使える",
      "explanation": "総数でも不足しています。"
    },
    {
      "id": "C",
      "text": "/26の利用可能数59個と余白を確認する",
      "explanation": "正解です。"
    },
    {
      "id": "D",
      "text": "予約IPは通信時だけ必要なので設計から外す",
      "explanation": "割り当て不可なので計画に必要です。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-cidr-106",
  "objectiveId": "reserved",
  "prompt": "プラットフォーム担当者は、あるサブネットで最大50個のIPv4アドレスを使う予定です。将来の増加数は確定していません。新しいサブネットのサイズを決める前に取るべき行動を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "correct",
  "source": {
    "label": "Subnet CIDR blocks",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "容量見積もり",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

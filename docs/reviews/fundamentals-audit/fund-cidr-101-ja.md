## fund-cidr-101
- locale: ja
- revision: 3
- correct: C
- asset SHA: 2bbeb28aac2d47e5d5284a4229d0e8df585acc52574977f61ca354e77e0cbcdd
- question SHA: 72ddf80e5e3cf7acc8cf5fb4234ece201c7d2dbbf89c4c3d43fa59b8716b0fd2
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
      "text": "/24は256個のIPv4アドレスを表す",
      "explanation": "2の8乗です。"
    },
    {
      "id": "B",
      "text": "/26は64個のIPv4アドレスを表す",
      "explanation": "2の6乗です。"
    },
    {
      "id": "C",
      "text": "連続する二つの/26は/24と同じ範囲になる",
      "explanation": "隣接する二つの/26は合わせて128個のアドレスを含みます。この範囲は/25に相当し、256個の/24全体にはなりません。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cidr-101",
  "objectiveId": "cidr",
  "prompt": "設計担当者が、10.0.0.0/24内で10.0.0.0/26と10.0.0.64/26を割り当てました。残りを別のサブネットに使えるか判断するとき、IPv4 CIDRについて誤っているものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Subnet CIDR blocks",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "範囲の計算",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

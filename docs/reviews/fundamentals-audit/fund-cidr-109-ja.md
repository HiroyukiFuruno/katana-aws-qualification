## fund-cidr-109
- locale: ja
- revision: 2
- correct: B,D
- asset SHA: 2bbeb28aac2d47e5d5284a4229d0e8df585acc52574977f61ca354e77e0cbcdd
- question SHA: e717d0d00df862cf4b0d0e6c54e02957afd465ca83759e9b660826b0c474adef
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "関連するルート表のIGW経路を確認する",
      "explanation": "到達条件を確認します。"
    },
    {
      "id": "B",
      "text": "サブネット名がpublicなのでルート表は見ない",
      "explanation": "正解です。名前は根拠になりません。"
    },
    {
      "id": "C",
      "text": "443番への許可とサービス待受を確認する",
      "explanation": "経路以外の必要条件です。"
    },
    {
      "id": "D",
      "text": "CIDRだけを見てポートと待受を確認しない",
      "explanation": "正解です。CIDRだけでは接続条件を満たしません。"
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cidr-109",
  "objectiveId": "public",
  "prompt": "運用担当者は、パブリックIPv4を持つEC2のWebアプリケーションにインターネットからHTTPS接続できない原因を調べています。調査方針として誤っているものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC security group rules",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "公開不能の調査",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

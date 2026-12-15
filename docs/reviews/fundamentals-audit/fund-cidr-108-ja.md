## fund-cidr-108
- locale: ja
- revision: 2
- correct: A,B
- asset SHA: 2bbeb28aac2d47e5d5284a4229d0e8df585acc52574977f61ca354e77e0cbcdd
- question SHA: b3e3effa9eda2e2cd6ee495d01b0164053546a8c9988fd3675d085c5a4674ba8
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "サブネットのルート表にIGWへの外部向け経路がある",
      "explanation": "正解です。IGWはルートのターゲットです。"
    },
    {
      "id": "B",
      "text": "EC2にパブリック IPv4 アドレスまたはElastic IPがある",
      "explanation": "正解です。IPv4でIGW経由の到達に必要です。"
    },
    {
      "id": "C",
      "text": "サブネット名がpublicである",
      "explanation": "名前は到達性を決めません。"
    },
    {
      "id": "D",
      "text": "CIDRが10.0.0.0/24である",
      "explanation": "CIDRの数字だけでは公開性を決めません。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cidr-108",
  "objectiveId": "public",
  "prompt": "Web担当者は、インターネット上の利用者からEC2へIPv4で直接HTTPS接続を受け付けます。アプリケーションの待ち受けと通信許可は設定済みです。アドレスと経路の条件として必要なものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "correct",
  "source": {
    "label": "Subnet route tables",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "公開条件",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

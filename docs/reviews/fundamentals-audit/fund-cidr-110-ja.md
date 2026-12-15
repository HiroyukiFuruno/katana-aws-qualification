## fund-cidr-110
- locale: ja
- revision: 2
- correct: B,C
- asset SHA: 2bbeb28aac2d47e5d5284a4229d0e8df585acc52574977f61ca354e77e0cbcdd
- question SHA: fb06fee75804a03381f6ae70b0b4077145272f30f056872e8d16f23bd386bfad
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html|https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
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
      "text": "必要な入口だけを公開経路へ置き、他層の外向き要件は別に設計する",
      "explanation": "公開する入口を限定し、内部層の外向き通信を個別に考える判断は適切です。"
    },
    {
      "id": "B",
      "text": "IGW経路があればセキュリティグループは不要である",
      "explanation": "経路と通信許可は別条件です。"
    },
    {
      "id": "C",
      "text": "privateという名前だけで外部到達を防げる",
      "explanation": "ルートやアドレス、許可を確認する必要があります。"
    },
    {
      "id": "D",
      "text": "Web層には公開経路を用意し、データベース層には必要な内部通信だけを許可する。",
      "explanation": "利用者による直接接続をWebに限り、データベース層の公開を避けられます。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cidr-110",
  "objectiveId": "public",
  "prompt": "アーキテクトは、公開Web、社内アプリ、データベースの三層をVPCに配置します。インターネットから直接接続させるのはWeb層だけです。この要件を満たす判断として誤っているものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Subnet route tables",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "層の公開範囲",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

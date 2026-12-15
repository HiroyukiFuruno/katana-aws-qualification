## fund-cidr-108
- locale: zh-CN
- revision: 2
- correct: A,B
- asset SHA: e164388004b96a8b65d33ea597a0a5513fe06d3664420017c6b8405a7d203ee0
- question SHA: 56f2f47772651132d2b3eeb2b9c54552a2bbfb7be6ada061785b740fc663cb96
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "子网路由表中存在指向 IGW 的出站路由",
      "explanation": "正确。IGW 是路由目标。"
    },
    {
      "id": "B",
      "text": "EC2 具有公有 IPv4 地址或 Elastic IP",
      "explanation": "正确。通过 IGW 实现 IPv4 可达性需要此条件。"
    },
    {
      "id": "C",
      "text": "子网名称为 public",
      "explanation": "名称不会决定可达性。"
    },
    {
      "id": "D",
      "text": "CIDR 为 10.0.0.0/24",
      "explanation": "仅凭 CIDR 中的数字无法决定是否公开。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cidr-108",
  "objectiveId": "public",
  "prompt": "Web 管理员允许互联网上的用户通过 IPv4 从互联网直接向 EC2 建立 HTTPS 连接。应用程序的监听和通信权限已配置完成。请选择两个必需的地址和路由条件。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "correct",
  "source": {
    "label": "子网路由表",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "公开访问条件",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

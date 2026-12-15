## fund-cidr-110
- locale: zh-CN
- revision: 2
- correct: B,C
- asset SHA: e164388004b96a8b65d33ea597a0a5513fe06d3664420017c6b8405a7d203ee0
- question SHA: 6e00c7a8ceb5562e6ed3fc9bdc209f30b45b15d91ce3d79af199f2a43e8b9389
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "仅将必要的入口放入公开路由，并单独设计其他层的出站需求",
      "explanation": "限制公开入口，并单独考虑内部层的出站通信，这一判断是恰当的。"
    },
    {
      "id": "B",
      "text": "只要存在 IGW 路由，就不需要安全组",
      "explanation": "路由和通信权限是不同的条件。"
    },
    {
      "id": "C",
      "text": "仅凭 private 这个名称就能阻止外部访问",
      "explanation": "必须检查路由、地址和权限。"
    },
    {
      "id": "D",
      "text": "为 Web 层提供公开路由，并仅允许数据库层所需的内部通信。",
      "explanation": "这会将用户的直接连接限制在 Web 层，并避免公开数据库层。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cidr-110",
  "objectiveId": "public",
  "prompt": "架构师将公开 Web 层、内部应用层和数据库层这三层部署在 VPC 中。只有 Web 层需要接受来自互联网的直接连接。请选择两个不符合此要求的判断。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "子网路由表",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "分层公开范围",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

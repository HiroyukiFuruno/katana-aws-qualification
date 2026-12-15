## fund-cidr-109
- locale: zh-CN
- revision: 2
- correct: B,D
- asset SHA: e164388004b96a8b65d33ea597a0a5513fe06d3664420017c6b8405a7d203ee0
- question SHA: 8400c96cbc0de7825dd4af1ffb909e89da5349dbcb9bc873a20ac29d1b24ba6b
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "检查相关路由表中的 IGW 路由",
      "explanation": "这会检查可达性条件。"
    },
    {
      "id": "B",
      "text": "因为子网名称是 public，所以不查看路由表",
      "explanation": "正确。名称不能作为依据。"
    },
    {
      "id": "C",
      "text": "检查对 443 端口的允许规则和服务监听",
      "explanation": "这是路由之外的必要条件。"
    },
    {
      "id": "D",
      "text": "只查看 CIDR，不检查端口和监听",
      "explanation": "正确。仅凭 CIDR 无法满足连接条件。"
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cidr-109",
  "objectiveId": "public",
  "prompt": "运维管理员正在调查：为什么无法从互联网通过 HTTPS 连接到具有公有 IPv4 地址的 EC2 上的 Web 应用程序。请选择两个错误的调查方针。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC 安全组规则",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "调查无法公开访问的问题",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

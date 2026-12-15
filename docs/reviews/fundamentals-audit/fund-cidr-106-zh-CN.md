## fund-cidr-106
- locale: zh-CN
- revision: 2
- correct: A,C
- asset SHA: e164388004b96a8b65d33ea597a0a5513fe06d3664420017c6b8405a7d203ee0
- question SHA: 485f65b7c02da773e7f85b125eb319b2a8e7d04bb8f60962c8231efaa4733a4f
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "将 AWS 预留的 IP 加入所需数量，然后选择 CIDR",
      "explanation": "正确。应根据可用地址数量进行判断。"
    },
    {
      "id": "B",
      "text": "/27 有 32 个地址，因此忽略预留地址后可以使用 50 个地址",
      "explanation": "即使按总数计算，地址也不够。"
    },
    {
      "id": "C",
      "text": "确认 /26 中的 59 个可用地址和余量",
      "explanation": "正确。"
    },
    {
      "id": "D",
      "text": "由于预留 IP 仅在通信时需要，因此将其从设计中排除",
      "explanation": "这些地址无法分配，因此必须纳入规划。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-cidr-106",
  "objectiveId": "reserved",
  "prompt": "平台工程师计划在某个子网中最多使用 50 个 IPv4 地址。未来增长量尚未确定。在确定新子网的大小之前，应采取哪些行动？请选择两项。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "correct",
  "source": {
    "label": "子网 CIDR 块",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "容量估算",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

## fund-cidr-001
- locale: zh-CN
- revision: 3
- correct: A
- asset SHA: e164388004b96a8b65d33ea597a0a5513fe06d3664420017c6b8405a7d203ee0
- question SHA: 03a56e824815e8b859ddd970e13640ee1d181c55749960f81ee4aca5a289790b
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
      "text": "/26 的范围比 /24 窄",
      "explanation": "正确。/26 有 6 个主机位，包含 64 个地址。"
    },
    {
      "id": "B",
      "text": "/26 的范围比 /24 宽",
      "explanation": "前缀长度越长，地址范围越窄。"
    },
    {
      "id": "C",
      "text": "前缀表示端口号。",
      "explanation": "CIDR 中斜杠后的数字表示网络部分的位数。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cidr-001",
  "objectiveId": "cidr",
  "prompt": "网络管理员正在比较具有相同起始地址的 IPv4 CIDR 块 10.0.0.0/24 和 10.0.0.0/26。请选择一个关于这两个地址范围关系的正确说法。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "correct",
  "source": {
    "label": "子网 CIDR 块",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "前缀与范围",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

## fund-dns-002
- locale: zh-TW
- revision: 3
- correct: A,C
- asset SHA: 5849d11ae3f17deb69b4a94a0d77a9e749390543c0cf410c48ca99a4f13ff010
- question SHA: 5366bd9ca78ad25227190fb3bdb0b7c47be0fab48ed8ddc10d3aa6312c8cafec
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: VPCやendpointを変えてもResolver inbound/outboundの経路と名前解決方向を確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "讓整個網際網路都能解析私有託管區域",
      "explanation": "私有託管區域用於在與其建立關聯的 VPC 內進行名稱解析。"
    },
    {
      "id": "B",
      "text": "確認查詢來源 VPC 與私有託管區域的關聯，以及記錄名稱",
      "explanation": "可以確認 Resolver 能夠參照的區域和名稱。"
    },
    {
      "id": "C",
      "text": "不使用 DNS，而是將 IP 位址寫入所有組態",
      "explanation": "這會使操作變更和疑難排解變得困難。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-dns-002",
  "objectiveId": "resolution",
  "prompt": "網路管理員正在評估一種組態，讓 VPC 內的 EC2 能夠解析註冊在 Route 53 私有託管區域中的名稱。請從下列組態中選擇兩個錯誤的組態。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "title": "VPC 名稱解析",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

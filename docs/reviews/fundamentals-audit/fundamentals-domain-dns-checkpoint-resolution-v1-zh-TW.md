## fundamentals.domain-dns.checkpoint.resolution.v1
- locale: zh-TW
- revision: 2
- correct: A
- asset SHA: 5849d11ae3f17deb69b4a94a0d77a9e749390543c0cf410c48ca99a4f13ff010
- question SHA: 48af88631595f0e8b8618bdef1a6e7f6a7c2b6cf7557a823897ffe2fafd7ec13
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: query sourceを変えてもResolverの名前解決経路とauthoritative zoneを分ける。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.resolution.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "DNS 傳回與網域名稱相對應的記錄之前",
  "prompt": "網路管理員正在調查 VPC 內的 EC2 無法解析 internal.example.com 的原因。請選取一項首先要確認的資訊。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "resolution",
  "sectionId": "resolution",
  "application": "apply",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "確認提出查詢的 VPC 與私有託管區域的關聯，以及記錄名稱",
      "explanation": "可以確認 Resolver 的查詢範圍與目標名稱。"
    },
    {
      "id": "B",
      "text": "重新簽發憑證",
      "explanation": "這與 DNS 解析之前的問題沒有直接關係。"
    },
    {
      "id": "C",
      "text": "將 TTL 設為 0",
      "explanation": "這無法修正遺漏的關聯或記錄。"
    },
    {
      "id": "D",
      "text": "無條件地將相同記錄新增至公有區域",
      "explanation": "這會改變私有名稱的設計邊界。"
    }
  ],
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "learning": {
    "reason": "可以確認 Resolver 的查詢範圍與目標名稱。",
    "concept": "私有 DNS 解析"
  }
}
```

## fundamentals.domain-dns.checkpoint.records.v1
- locale: zh-TW
- revision: 2
- correct: C
- asset SHA: 5849d11ae3f17deb69b4a94a0d77a9e749390543c0cf410c48ca99a4f13ff010
- question SHA: 6c35ddc90dd57290d04e2db7c49b35cfaefa663555a15fd4688a4f091583f7eb
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: record typeを変えてもalias/non-aliasとzone apex制約を確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.records.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "選擇符合目的地的 DNS 記錄",
  "prompt": "DNS 管理員將 Route 53 託管區域的頂點 example.com 指向 CloudFront 分佈。請選擇一個要使用的記錄設定。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "records",
  "sectionId": "records",
  "application": "apply",
  "correct": [
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "CNAME",
      "explanation": "您無法在區域頂點建立 CNAME 記錄。"
    },
    {
      "id": "B",
      "text": "MX",
      "explanation": "用於郵件傳遞目的地。"
    },
    {
      "id": "C",
      "text": "別名 A 或別名 AAAA 記錄",
      "explanation": "可以透過別名將流量指向支援的 AWS 資源。"
    },
    {
      "id": "D",
      "text": "TXT",
      "explanation": "它不是用來以任意文字指定目的地。"
    }
  ],
  "source": {
    "label": "選擇別名和非別名記錄",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
  },
  "learning": {
    "reason": "可以透過別名將流量指向支援的 AWS 資源。",
    "concept": "記錄選擇"
  }
}
```

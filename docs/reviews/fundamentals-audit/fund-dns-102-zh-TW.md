## fund-dns-102
- locale: zh-TW
- revision: 2
- correct: A
- asset SHA: 5849d11ae3f17deb69b4a94a0d77a9e749390543c0cf410c48ca99a4f13ff010
- question SHA: 3439f5fd9ade58f0cc3ec832fddbffa82b5bf2e3f5745aacd32f62e06581b280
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: AWS resourceを変えてもaliasと非aliasのtarget/zone apex制約を分ける。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "在託管區域頂點建立指向 CloudFront 網域名稱的 CNAME 記錄。",
      "explanation": "無法在託管區域頂點建立一般 CNAME 記錄。指向 CloudFront 時應使用別名。"
    },
    {
      "id": "B",
      "text": "針對 IPv4，建立指向 CloudFront 分佈的別名 A 記錄。",
      "explanation": "Route 53 別名 A 記錄可以將託管區域頂點指向 CloudFront。"
    },
    {
      "id": "C",
      "text": "針對 IPv6，建立指向 CloudFront 分佈的別名 AAAA 記錄。",
      "explanation": "如果也提供 IPv6，請將別名 AAAA 記錄與 A 記錄分開設定。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-102",
  "objectiveId": "records",
  "prompt": "DNS 管理員將託管區域的頂點 example.com 指向啟用 IPv6 的 CloudFront 分佈。分佈上的替代網域名稱和憑證已設定完成。請選擇一個錯誤的 Route 53 組態。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "records",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "選擇別名與非別名記錄",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
  },
  "title": "別名與 CNAME",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

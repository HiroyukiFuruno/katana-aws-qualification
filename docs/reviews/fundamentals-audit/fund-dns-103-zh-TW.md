## fund-dns-103
- locale: zh-TW
- revision: 3
- correct: A
- asset SHA: 5849d11ae3f17deb69b4a94a0d77a9e749390543c0cf410c48ca99a4f13ff010
- question SHA: f483b86a4cdb530933863d27a9545f3d667f7600d1f9b05ae14a3197ee029ecb
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: routing targetを変えてもrecord valueとpolicyの組み合わせを確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "CNAME 記錄",
      "explanation": "CNAME 會指向另一個 DNS 名稱。"
    },
    {
      "id": "B",
      "text": "AAAA 記錄",
      "explanation": "AAAA 會指向 IPv6 位址。"
    },
    {
      "id": "C",
      "text": "CAA 記錄",
      "explanation": "CAA 用於控制憑證發行者。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-103",
  "objectiveId": "records",
  "prompt": "DNS 管理員希望將子網域 api.example.com 設為由另一家業者管理的 api.vendor.example.net 的別名。請選擇一個用於此用途的 DNS 記錄。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "records",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53 支援的 DNS 記錄類型",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
  },
  "title": "記錄類型",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

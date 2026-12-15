## fund-dns-001
- locale: zh-TW
- revision: 3
- correct: B,C
- asset SHA: 5849d11ae3f17deb69b4a94a0d77a9e749390543c0cf410c48ca99a4f13ff010
- question SHA: a224e0e2335229fece17696ed9393ee4347b5ffb3caae660bbe23c96f4507cc5
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: public/private zoneやrecord typeを変えても authoritative DNS、resolver、health/routingの責務を分ける。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "傳回與名稱相對應的連線目的地資訊",
      "explanation": "DNS 會根據名稱傳回記錄回應。"
    },
    {
      "id": "B",
      "text": "保證 HTTPS 憑證的有效性",
      "explanation": "TLS 憑證的驗證與 DNS 無關。"
    },
    {
      "id": "C",
      "text": "完成應用程式驗證",
      "explanation": "驗證是應用程式的職責。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-001",
  "objectiveId": "resolution",
  "prompt": "當使用者連線至 www.example.com 時，請選出兩項關於 DNS 作用的不正確說明。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon Route 53 concepts",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html"
  },
  "title": "名稱解析的作用",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

## fundamentals.domain-dns.checkpoint.boundary.v1
- locale: zh-TW
- revision: 2
- correct: D
- asset SHA: 5849d11ae3f17deb69b4a94a0d77a9e749390543c0cf410c48ca99a4f13ff010
- question SHA: 330e10170360c225b69fb3c182af3253ad0db5590fef03d584d58c807f838642
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。 AWS CloudFront CNAME/HTTPS補助資料で証明書名・期限/HTTPS要件の直接事実を確認し、DNS/TLS診断の設問適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: DNS成功後のTLS/証明書条件を変えてもDNS層と証明書層を分離して診断する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.boundary.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "區分名稱解析與連線後的故障",
  "prompt": "營運人員使用 dig 確認訂購網站解析為預期的 IP 位址。瀏覽器在 HTTPS 連線中顯示憑證錯誤。請選擇下一個疑難排解步驟。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "boundary",
  "sectionId": "boundary",
  "application": "integrate",
  "correct": [
    "D"
  ],
  "choices": [
    {
      "id": "A",
      "text": "刪除 DNS 記錄",
      "explanation": "這會破壞名稱解析。"
    },
    {
      "id": "B",
      "text": "縮短 TTL",
      "explanation": "這無法修正現有的憑證錯誤。"
    },
    {
      "id": "C",
      "text": "停止 Route 53",
      "explanation": "這無法隔離 DNS 以外的問題。"
    },
    {
      "id": "D",
      "text": "檢查目的地提供的憑證名稱、有效期間與 TLS 設定",
      "explanation": "這可驗證 DNS 成功後的 TLS 責任。"
    }
  ],
  "source": {
    "label": "Route 53 運作狀態檢查與路由",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
  },
  "learning": {
    "reason": "這可驗證 DNS 成功後的 TLS 責任。",
    "concept": "DNS 與 TLS"
  }
}
```

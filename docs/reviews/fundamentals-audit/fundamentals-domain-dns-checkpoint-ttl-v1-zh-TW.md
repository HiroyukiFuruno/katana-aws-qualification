## fundamentals.domain-dns.checkpoint.ttl.v1
- locale: zh-TW
- revision: 2
- correct: B
- asset SHA: 5849d11ae3f17deb69b4a94a0d77a9e749390543c0cf410c48ca99a4f13ff010
- question SHA: 7c33d458a522306dbe12445def869b5819e0a5446ce559bf49cadd7566e25585
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: TTLを変えてもcache残存と変更反映遅延を考慮する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.ttl.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "TTL 是快取可保留回應的時間",
  "prompt": "DNS 管理員切換目的地後，部分使用者仍連線到舊 IP 位址。請選擇一個原因，說明此時縮短 TTL 為何不會讓舊回應立即消失。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "ttl",
  "sectionId": "ttl",
  "application": "apply",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Route 53 拒絕了變更",
      "explanation": "這不一定表示變更遭到拒絕。"
    },
    {
      "id": "B",
      "text": "解析器依照舊 TTL 快取現有回應",
      "explanation": "現有快取會保留到舊 TTL 到期為止。"
    },
    {
      "id": "C",
      "text": "無法變更 A 記錄",
      "explanation": "A 記錄也可以變更。"
    },
    {
      "id": "D",
      "text": "TLS 憑證固定了 DNS",
      "explanation": "TLS 與 DNS 快取是不同的問題。"
    }
  ],
  "source": {
    "label": "Route 53 DNS 設定未生效",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
  },
  "learning": {
    "reason": "現有快取會保留到舊 TTL 到期為止。",
    "concept": "變更 TTL 的影響"
  }
}
```

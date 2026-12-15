## fund-dns-107
- locale: zh-TW
- revision: 3
- correct: A
- asset SHA: 5849d11ae3f17deb69b4a94a0d77a9e749390543c0cf410c48ca99a4f13ff010
- question SHA: 4f80e71854c5f88178959689fbeb80ebb51b684638f705bfc92d30928317edf9
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: domain/recordを変えても変更後の検証・rollback・cache影響を確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "權威 DNS 伺服器只能回應 300 個查詢。",
      "explanation": "TTL 以秒為單位表示快取時間。它不會限制 DNS 查詢的數量。"
    },
    {
      "id": "B",
      "text": "遞迴 DNS 解析器通常可以將回應快取最多 300 秒。",
      "explanation": "快取的回應到期後，解析器會在需要回答新查詢時再次取得記錄。"
    },
    {
      "id": "C",
      "text": "TTL 與 Web 伺服器的 HTTP 回應時間無關。",
      "explanation": "TTL 指定 DNS 回應可以快取多久。它不表示 Web 伺服器回應 HTTP 要求的速度。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-107",
  "objectiveId": "ttl",
  "prompt": "網站營運人員將網站 A 記錄的 TTL 設定為 300。訪客使用的遞迴 DNS 解析器取得了該記錄。關於 TTL 的說法中，哪一項是錯誤的？",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 DNS 最佳實務",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "TTL 的意義",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

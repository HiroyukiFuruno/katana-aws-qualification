## fund-dns-108
- locale: zh-TW
- revision: 2
- correct: B
- asset SHA: 5849d11ae3f17deb69b4a94a0d77a9e749390543c0cf410c48ca99a4f13ff010
- question SHA: 6631f947eec643713fcd9dead63a22ae2c52dddf40b2ea6bf40d7427dc46adb2
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html=>https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: hosted zoneを変えても authoritative dataとresolver cacheを混同しない。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "查看 CloudFront 的來源設定，確認目標主機名稱、通訊協定和連接埠是否正確。",
      "explanation": "由於要求已從檢視器到達 CloudFront，因此調查從 CloudFront 到來源的連線條件。"
    },
    {
      "id": "B",
      "text": "重新建立檢視器使用的 DNS 記錄，不調查從 CloudFront 到來源的通訊。",
      "explanation": "檢視器使用的名稱已經成功解析。若要調查 502 的原因，應檢查 CloudFront 和來源端的回應。"
    },
    {
      "id": "C",
      "text": "記錄發生時間和要求識別碼，然後比對 CloudFront 的回應與來源端記錄。",
      "explanation": "追蹤相關要求的記錄，有助於縮小範圍，判斷要求是否到達目標，以及哪一方傳回回應。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-dns-108",
  "objectiveId": "boundary",
  "prompt": "Web 營運人員確認訂單網站的主機名稱已依預期解析至 CloudFront。瀏覽器從 CloudFront 收到 HTTP 502。請選出此階段一項錯誤的調查方針。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "boundary",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon Route 53 概念",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html"
  },
  "title": "DNS 與 HTTP",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

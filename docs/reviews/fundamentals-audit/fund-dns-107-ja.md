## fund-dns-107
- locale: ja
- revision: 3
- correct: A
- asset SHA: f7870f5bc283cfe8e05ed08195d97109e1ef935879699f6d1af0646b3b89cf83
- question SHA: 8fb44cd8d57db604b46b2c4805cff815bdaa78e149045d97e3cfa3730dd7bf40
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "権威DNSが応答できる問い合わせが300件に制限される。",
      "explanation": "TTLは応答をキャッシュできる時間を秒で表す値です。問い合わせの件数を制限する機能はありません。"
    },
    {
      "id": "B",
      "text": "再帰DNSリゾルバーは取得した応答を通常は最長300秒キャッシュできる。",
      "explanation": "再帰DNSリゾルバーは、キャッシュした応答のTTLが切れたら、新しい問い合わせに応じてレコードを取り直します。"
    },
    {
      "id": "C",
      "text": "TTLはWebサーバーのHTTP応答時間とは別の値である。",
      "explanation": "TTLはDNS応答を保存できる時間を表します。WebサーバーがHTTPリクエストに答える速さは表しません。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-107",
  "objectiveId": "ttl",
  "prompt": "サイト運用担当者は、サイトのAレコードにTTLを300と設定しました。利用者が使う再帰DNSリゾルバーがレコードを取得した場合、TTLの説明として誤っているものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 DNS best practices",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "TTLの意味",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

## fund-dns-108
- locale: ja
- revision: 2
- correct: B
- asset SHA: f7870f5bc283cfe8e05ed08195d97109e1ef935879699f6d1af0646b3b89cf83
- question SHA: 831a27c58d46d20c48feb04263f91e9af271840853db238ffd863d549eb242e9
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "CloudFrontのオリジン設定を見て、接続先のホスト名、プロトコル、ポートが正しいか確認する。",
      "explanation": "閲覧者からCloudFrontには届いているので、CloudFrontからオリジンへの接続条件を調べます。"
    },
    {
      "id": "B",
      "text": "閲覧者が使うDNSレコードを作り直し、CloudFrontからオリジンへの通信は調べない。",
      "explanation": "閲覧者が使う名前は既に解決できています。502の原因を調べるには、CloudFrontやオリジン側の応答を確認します。"
    },
    {
      "id": "C",
      "text": "発生した時刻とリクエストの識別子を記録し、CloudFrontの応答とオリジン側の記録を照合する。",
      "explanation": "該当するリクエストの記録を追うと、接続先まで届いたかや、どちらが応答を返したかを絞れます。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-dns-108",
  "objectiveId": "boundary",
  "prompt": "Web担当者は、注文サイトのホスト名が予定どおりCloudFrontへ解決されることを確認しました。ブラウザはCloudFrontからHTTP 502を受け取ります。この段階の調査方針として誤っているものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "boundary",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon Route 53 concepts",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html"
  },
  "title": "DNSとHTTP",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

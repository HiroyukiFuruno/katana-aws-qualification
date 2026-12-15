## fund-dns-101
- locale: ja
- revision: 2
- correct: A,B
- asset SHA: f7870f5bc283cfe8e05ed08195d97109e1ef935879699f6d1af0646b3b89cf83
- question SHA: aeeee37275d405d3d48b920ff3b21e84ecb241f24dea19cdead0614828e66e5d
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
- condition-change: 条件変更: record typeを変えてもA/AAAA/CNAME等の値・用途を公式定義に沿って選ぶ。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "IPv4アドレスのAレコード",
      "explanation": "AレコードはIPv4へ対応付けます。"
    },
    {
      "id": "B",
      "text": "IPv6アドレスのAAAAレコード",
      "explanation": "AAAAレコードはIPv6へ対応付けます。"
    },
    {
      "id": "C",
      "text": "メール配送先のMXレコードだけ",
      "explanation": "MXはメール配送先でWebのアドレスではありません。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-dns-101",
  "objectiveId": "records",
  "prompt": "IPv4とIPv6の両方でweb.example.comへ到達させます。必要なレコードの組み合わせを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "records",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route 53 supported DNS record types",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
  },
  "title": "AとAAAA",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

## fundamentals.domain-dns.checkpoint.records.v1
- locale: ja
- revision: 2
- correct: C
- asset SHA: f7870f5bc283cfe8e05ed08195d97109e1ef935879699f6d1af0646b3b89cf83
- question SHA: 1b53b49625b320609fb15654fdd4fab52d2ab16b99a1e185913a87b14065edf0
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: record typeを変えてもalias/non-aliasとzone apex制約を確認する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.records.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "接続先に合うDNSレコードを選ぶ",
  "prompt": "DNS担当者は、Route 53のホストゾーンの頂点である example.com を、CloudFrontディストリビューションへ向けます。使用するレコードの設定を1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "records",
  "sectionId": "records",
  "application": "apply",
  "correct": [
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "CNAME",
      "explanation": "ゾーンの頂点には CNAME レコードを作成できません。"
    },
    {
      "id": "B",
      "text": "MX",
      "explanation": "メール配送先用です。"
    },
    {
      "id": "C",
      "text": "エイリアス A またはエイリアス AAAA レコード",
      "explanation": "対応するAWSリソースへエイリアスで向けられます。"
    },
    {
      "id": "D",
      "text": "TXT",
      "explanation": "任意テキストで接続先を指定するものではありません。"
    }
  ],
  "source": {
    "label": "Choosing alias and non-alias records",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
  },
  "learning": {
    "reason": "対応するAWSリソースへエイリアスで向けられます。",
    "concept": "レコード選択"
  }
}
```

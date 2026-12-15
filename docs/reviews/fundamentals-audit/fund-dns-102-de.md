## fund-dns-102
- locale: de
- revision: 2
- correct: A
- asset SHA: b28afb8132b7bb139d29d75075c27313346b66768a7ddfa192b3eb8f12f2476b
- question SHA: 937bf66eacb5f66adefbf6b625caa950dc46224fc04cf452c92057c406c8d4de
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: AWS resourceを変えてもaliasと非aliasのtarget/zone apex制約を分ける。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Am Apex der Hosted Zone einen CNAME-Datensatz erstellen, der auf den CloudFront-Domänennamen verweist.",
      "explanation": "Ein gewöhnlicher CNAME-Datensatz kann nicht am Apex der Hosted Zone erstellt werden. Verwenden Sie beim Verweisen auf CloudFront einen Alias."
    },
    {
      "id": "B",
      "text": "Für IPv4 einen Alias-A-Datensatz erstellen, der auf die CloudFront-Distribution verweist.",
      "explanation": "Ein Route-53-Alias-A-Datensatz kann vom Apex der Hosted Zone auf CloudFront verweisen."
    },
    {
      "id": "C",
      "text": "Für IPv6 einen Alias-AAAA-Datensatz erstellen, der auf die CloudFront-Distribution verweist.",
      "explanation": "Wenn auch IPv6 bereitgestellt wird, konfigurieren Sie einen Alias-AAAA-Datensatz getrennt vom A-Datensatz."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-102",
  "objectiveId": "records",
  "prompt": "Ein DNS-Administrator verweist den Apex der Hosted Zone, example.com, auf eine IPv6-fähige CloudFront-Distribution. Der alternative Domänenname und das Zertifikat sind bereits auf der Distribution konfiguriert. Wählen Sie eine falsche Route-53-Konfiguration aus.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "records",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Auswahl von Alias- und Nicht-Alias-Datensätzen",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
  },
  "title": "Aliases und CNAME",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

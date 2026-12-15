## fundamentals.domain-dns.checkpoint.records.v1
- locale: de
- revision: 2
- correct: C
- asset SHA: b28afb8132b7bb139d29d75075c27313346b66768a7ddfa192b3eb8f12f2476b
- question SHA: ee0597dd68deb1096466d5d1c1c76eb9f1a367fbc33e22befc03b90b4fc3acf2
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.records.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "Den passenden DNS-Datensatz zum Ziel auswählen",
  "prompt": "Ein DNS-Administrator leitet example.com, den Apex einer Route-53-Hosted-Zone, an eine CloudFront-Distribution weiter. Wählen Sie eine zu verwendende Datensatzkonfiguration aus.",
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
      "explanation": "Am Apex der Zone können Sie keinen CNAME-Datensatz erstellen."
    },
    {
      "id": "B",
      "text": "MX",
      "explanation": "Für Ziele der E-Mail-Zustellung."
    },
    {
      "id": "C",
      "text": "Alias-A- oder Alias-AAAA-Datensatz",
      "explanation": "Damit kann der Datenverkehr per Alias an eine unterstützte AWS-Ressource weitergeleitet werden."
    },
    {
      "id": "D",
      "text": "TXT",
      "explanation": "Damit wird kein Ziel mit beliebigem Text angegeben."
    }
  ],
  "source": {
    "label": "Auswahl von Alias- und Nicht-Alias-Datensätzen",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
  },
  "learning": {
    "reason": "Damit kann der Datenverkehr per Alias an eine unterstützte AWS-Ressource weitergeleitet werden.",
    "concept": "Auswahl des Datensatzes"
  }
}
```

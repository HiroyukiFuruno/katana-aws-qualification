## fundamentals.domain-dns.checkpoint.records.v1
- locale: fr
- revision: 2
- correct: C
- asset SHA: 74071b5295c679da34da464c599a63a226a4cb059012815ec03e156a3c56a16b
- question SHA: 03ab194514a0d6d30a1a2f5dab2db4a1c7ead302ac3732c83aff6f181d73a47b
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.records.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "Choisir l’enregistrement DNS correspondant à la destination",
  "prompt": "Un administrateur DNS dirige example.com, l’apex d’une zone hébergée Route 53, vers une distribution CloudFront. Choisissez une configuration d’enregistrement à utiliser.",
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
      "explanation": "Vous ne pouvez pas créer d’enregistrement CNAME à l’apex de la zone."
    },
    {
      "id": "B",
      "text": "MX",
      "explanation": "Utilisé pour les destinations de distribution des e-mails."
    },
    {
      "id": "C",
      "text": "Enregistrement A d’alias ou enregistrement AAAA d’alias",
      "explanation": "Il permet de diriger le trafic vers une ressource AWS prise en charge au moyen d’un alias."
    },
    {
      "id": "D",
      "text": "TXT",
      "explanation": "Il ne sert pas à spécifier une destination avec du texte arbitraire."
    }
  ],
  "source": {
    "label": "Choix des enregistrements avec et sans alias",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
  },
  "learning": {
    "reason": "Il permet de diriger le trafic vers une ressource AWS prise en charge au moyen d’un alias.",
    "concept": "Sélection d’un enregistrement"
  }
}
```

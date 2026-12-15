## fundamentals.domain-dns.checkpoint.records.v1
- locale: it
- revision: 2
- correct: C
- asset SHA: 1f4818224d2f44b0ac16f7aa7820eb3218988f95a5b95fed2ba05a2dffc13fe7
- question SHA: fce75957cc815c3ad5cf969174ff47811627433baf784cdb1fc4b23975443cd1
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.records.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "Scegliere il record DNS adatto alla destinazione",
  "prompt": "Un amministratore DNS indirizza example.com, l’apice di una zona ospitata di Route 53, verso una distribuzione CloudFront. Scegliere una configurazione del record da utilizzare.",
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
      "explanation": "Non è possibile creare un record CNAME all’apice della zona."
    },
    {
      "id": "B",
      "text": "MX",
      "explanation": "Viene utilizzato per le destinazioni di consegna della posta."
    },
    {
      "id": "C",
      "text": "Record A alias o record AAAA alias",
      "explanation": "Consente di indirizzare il traffico verso una risorsa AWS supportata tramite un alias."
    },
    {
      "id": "D",
      "text": "TXT",
      "explanation": "Non viene utilizzato per specificare una destinazione con testo arbitrario."
    }
  ],
  "source": {
    "label": "Scelta dei record alias e non alias",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
  },
  "learning": {
    "reason": "Consente di indirizzare il traffico verso una risorsa AWS supportata tramite un alias.",
    "concept": "Selezione del record"
  }
}
```

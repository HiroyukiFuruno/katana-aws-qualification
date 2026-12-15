## fundamentals.domain-dns.checkpoint.ttl.v1
- locale: it
- revision: 2
- correct: B
- asset SHA: 1f4818224d2f44b0ac16f7aa7820eb3218988f95a5b95fed2ba05a2dffc13fe7
- question SHA: d75ef885b9d694051f61a378aae2ec435b066329056873e9fedbd349e52332be
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: TTLを変えてもcache残存と変更反映遅延を考慮する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.ttl.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "TTL è il tempo durante il quale una cache può conservare una risposta",
  "prompt": "Dopo che un amministratore DNS cambia la destinazione, alcuni utenti continuano a connettersi al vecchio indirizzo IP. Scegliere un motivo per cui ridurre il TTL in questo momento non fa scomparire immediatamente la vecchia risposta.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "ttl",
  "sectionId": "ttl",
  "application": "apply",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Route 53 sta rifiutando la modifica",
      "explanation": "Non significa necessariamente che la modifica sia stata rifiutata."
    },
    {
      "id": "B",
      "text": "Il resolver memorizza nella cache la risposta esistente in base al vecchio TTL",
      "explanation": "Le cache esistenti rimangono fino alla scadenza del vecchio TTL."
    },
    {
      "id": "C",
      "text": "I record A non possono essere modificati",
      "explanation": "Anche i record A possono essere modificati."
    },
    {
      "id": "D",
      "text": "Il certificato TLS fissa il DNS",
      "explanation": "TLS e la memorizzazione nella cache DNS sono distinti."
    }
  ],
  "source": {
    "label": "Le impostazioni DNS di Route 53 non sono effettive",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
  },
  "learning": {
    "reason": "Le cache esistenti rimangono fino alla scadenza del vecchio TTL.",
    "concept": "Impatto della modifica del TTL"
  }
}
```

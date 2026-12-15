## fund-dns-001
- locale: it
- revision: 3
- correct: B,C
- asset SHA: 1f4818224d2f44b0ac16f7aa7820eb3218988f95a5b95fed2ba05a2dffc13fe7
- question SHA: 2302afbe3caac4a6b2a1d10173698b0b64f79382fb759a001a2ddb7cb7279d75
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: public/private zoneやrecord typeを変えても authoritative DNS、resolver、health/routingの責務を分ける。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Restituire le informazioni sulla destinazione della connessione corrispondenti a un nome",
      "explanation": "Il DNS restituisce le risposte dei record in base ai nomi."
    },
    {
      "id": "B",
      "text": "Garantire la validità dei certificati HTTPS",
      "explanation": "La verifica dei certificati TLS è separata dal DNS."
    },
    {
      "id": "C",
      "text": "Completare l’autenticazione dell’applicazione",
      "explanation": "L’autenticazione è responsabilità dell’applicazione."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-001",
  "objectiveId": "resolution",
  "prompt": "Quando un utente si connette a www.example.com, seleziona due affermazioni errate sul ruolo del DNS.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon Route 53 concepts",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html"
  },
  "title": "Il ruolo della risoluzione dei nomi",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

## fund-dns-107
- locale: it
- revision: 3
- correct: A
- asset SHA: 1f4818224d2f44b0ac16f7aa7820eb3218988f95a5b95fed2ba05a2dffc13fe7
- question SHA: aa607a896b30bfd0d0c8c49f30a6ade0e71f0419e77f5ea2d6c65fb25f488cb3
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Il server DNS autorevole è limitato a rispondere a 300 query.",
      "explanation": "Il TTL indica per quanti secondi la risposta può essere memorizzata nella cache. Non limita il numero di query DNS."
    },
    {
      "id": "B",
      "text": "Il resolver DNS ricorsivo può normalmente memorizzare la risposta nella cache per un massimo di 300 secondi.",
      "explanation": "Dopo la scadenza della risposta memorizzata nella cache, il resolver recupera nuovamente il record quando deve rispondere a una nuova query."
    },
    {
      "id": "C",
      "text": "Il TTL è indipendente dal tempo di risposta HTTP del server web.",
      "explanation": "Il TTL specifica per quanto tempo una risposta DNS può essere memorizzata nella cache. Non misura la velocità con cui un server web risponde alle richieste HTTP."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-107",
  "objectiveId": "ttl",
  "prompt": "Un operatore del sito imposta a 300 il TTL del record A del sito. Un resolver DNS ricorsivo utilizzato dai visitatori recupera tale record. Quale affermazione sul TTL è errata?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Best practice DNS di Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "Significato del TTL",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

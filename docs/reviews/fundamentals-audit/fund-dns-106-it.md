## fund-dns-106
- locale: it
- revision: 3
- correct: B,C
- asset SHA: 1f4818224d2f44b0ac16f7aa7820eb3218988f95a5b95fed2ba05a2dffc13fe7
- question SHA: 6c3b0d66cb64f30142be8204ac8c4947420dc0c048ef8c1c7672a43dfac27604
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
- condition-change: 条件変更: resolver構成を変えてもDNS best practiceの冗長性・監視・権限分離を確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Ridurre solo il TTL subito dopo lo spostamento.",
      "explanation": "Le cache che usano il TTL precedente rimarranno."
    },
    {
      "id": "B",
      "text": "Continuare a mantenere in esecuzione la destinazione precedente anche dopo lo spostamento, finché le risposte DNS della destinazione precedente non raggiungono la fine del periodo di validità nella cache.",
      "explanation": "In questo modo gli utenti che usano le risposte precedenti possono rimanere connessi."
    },
    {
      "id": "C",
      "text": "Prima dello spostamento, verificare il TTL corrente, ridurlo e attendere la scadenza delle cache memorizzate con il TTL precedentemente più lungo.",
      "explanation": "Anche riducendo il TTL in anticipo, il tempo di scadenza delle cache memorizzate con il TTL precedente non cambia immediatamente."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-106",
  "objectiveId": "ttl",
  "prompt": "Il team operativo di un sito di commercio elettronico modificherà il giorno successivo i record DNS di Route 53 per passare a una nuova destinazione. Il team vuole inoltre mantenere connessi gli utenti che hanno nella cache le risposte DNS della destinazione precedente. Seleziona due azioni corrette per il piano di spostamento.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "correct",
  "source": {
    "label": "Best practice DNS di Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "TTL prima dello spostamento",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

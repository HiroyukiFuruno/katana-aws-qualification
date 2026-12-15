## fundamentals.domain-dns.checkpoint.resolution.v1
- locale: it
- revision: 2
- correct: A
- asset SHA: 1f4818224d2f44b0ac16f7aa7820eb3218988f95a5b95fed2ba05a2dffc13fe7
- question SHA: 7bf4c9514fe488c9e8d04942e7abedfac5dc8f359572c86f9e96384b5b67e634
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: query sourceを変えてもResolverの名前解決経路とauthoritative zoneを分ける。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.resolution.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "Fino a quando DNS restituisce il record corrispondente al nome di dominio",
  "prompt": "Un amministratore di rete sta indagando sul motivo per cui internal.example.com non può essere risolto da un’istanza EC2 nella VPC. Seleziona un’informazione da verificare per prima.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "resolution",
  "sectionId": "resolution",
  "application": "apply",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Verificare l’associazione tra la VPC che invia la query e la zona ospitata privata, oltre al nome del record",
      "explanation": "Questo consente di verificare l’ambito di ricerca del Resolver e il nome di destinazione."
    },
    {
      "id": "B",
      "text": "Riemettere il certificato",
      "explanation": "Questo non è direttamente correlato al problema precedente alla risoluzione DNS."
    },
    {
      "id": "C",
      "text": "Impostare il TTL su 0",
      "explanation": "Questo non corregge un’associazione o un record mancante."
    },
    {
      "id": "D",
      "text": "Aggiungere incondizionatamente lo stesso record alla zona pubblica",
      "explanation": "Questo modifica il confine di progettazione del nome privato."
    }
  ],
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "learning": {
    "reason": "Questo consente di verificare l’ambito di ricerca del Resolver e il nome di destinazione.",
    "concept": "Risoluzione DNS privata"
  }
}
```

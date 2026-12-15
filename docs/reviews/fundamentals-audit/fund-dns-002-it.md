## fund-dns-002
- locale: it
- revision: 3
- correct: A,C
- asset SHA: 1f4818224d2f44b0ac16f7aa7820eb3218988f95a5b95fed2ba05a2dffc13fe7
- question SHA: 6b702eddd7427d52638852d18f07b5722b7bb627b95eeec3ffbc2f2d93d95ec7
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: VPCやendpointを変えてもResolver inbound/outboundの経路と名前解決方向を確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Consentire la risoluzione della zona ospitata privata da tutta Internet",
      "explanation": "Una zona ospitata privata viene utilizzata per la risoluzione dei nomi all’interno delle VPC associate."
    },
    {
      "id": "B",
      "text": "Verificare l’associazione tra la VPC di origine della query e la zona ospitata privata, nonché il nome del record",
      "explanation": "È possibile verificare la zona e il nome a cui Resolver può fare riferimento."
    },
    {
      "id": "C",
      "text": "Scrivere gli indirizzi IP in tutte le configurazioni senza usare DNS",
      "explanation": "Questo rende difficili le modifiche operative e la risoluzione dei problemi."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-dns-002",
  "objectiveId": "resolution",
  "prompt": "Un amministratore di rete sta valutando una configurazione che consenta di risolvere, dalle istanze EC2 all’interno di una VPC, i nomi registrati in una zona ospitata privata di Route 53. Seleziona due configurazioni errate tra quelle seguenti.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "title": "Risoluzione dei nomi della VPC",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

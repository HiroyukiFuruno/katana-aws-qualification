## fund-dns-110
- locale: it
- revision: 2
- correct: A,C
- asset SHA: 1f4818224d2f44b0ac16f7aa7820eb3218988f95a5b95fed2ba05a2dffc13fe7
- question SHA: 73fecfcae89cbefda7080dec24ee9e490f509738d8c5cfbd4f61904824af5c4d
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
- condition-change: 条件変更: VPCを変えても Resolver rules/endpoint と public DNS delegationを別に評価する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Esporre la zona privata a tutta Internet",
      "explanation": "Ciò contraddice lo scopo di una zona privata."
    },
    {
      "id": "B",
      "text": "Mantenere una zona pubblica per gli utenti esterni",
      "explanation": "La risoluzione dei nomi per gli utenti esterni può continuare."
    },
    {
      "id": "C",
      "text": "Assegnare un IP fisso a ogni client",
      "explanation": "In questo modo si perde la gestione fornita dalla risoluzione dei nomi."
    },
    {
      "id": "D",
      "text": "Verificare l’associazione VPC della zona ospitata privata e le risposte previste all’interno e all’esterno della VPC",
      "explanation": "Ciò consente di separare l’ambito delle query nella progettazione."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-dns-110",
  "objectiveId": "resolution",
  "prompt": "Esistono una zona ospitata pubblica e una privata con lo stesso nome e si vuole restituire una destinazione diversa solo all’interno della VPC. Seleziona due progettazioni errate.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "title": "Confine pubblico",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

## fund-dns-106
- locale: de
- revision: 3
- correct: B,C
- asset SHA: b28afb8132b7bb139d29d75075c27313346b66768a7ddfa192b3eb8f12f2476b
- question SHA: 78f1862e910ff1bd3a07825f1dd5a9497c33925492a8555422360e5c7f2442e8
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Nur den TTL unmittelbar nach der Umschaltung verkürzen.",
      "explanation": "Caches, die den alten TTL verwenden, bleiben bestehen."
    },
    {
      "id": "B",
      "text": "Das alte Ziel auch nach der Umschaltung weiter betreiben, bis die DNS-Antworten für das alte Ziel das Ende ihrer Cache-Gültigkeitsdauer erreichen.",
      "explanation": "So können Benutzer, die die alten Antworten verwenden, weiterhin verbunden bleiben."
    },
    {
      "id": "C",
      "text": "Vor der Umschaltung den aktuellen TTL prüfen, ihn verkürzen und warten, bis die mit dem zuvor längeren TTL gespeicherten Caches ablaufen.",
      "explanation": "Auch wenn der TTL im Voraus verkürzt wird, ändert sich die Ablaufzeit der mit dem alten TTL gespeicherten Caches dadurch nicht sofort."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-106",
  "objectiveId": "ttl",
  "prompt": "Das Betriebsteam einer E-Commerce-Website wird am nächsten Tag die Route-53-DNS-Einträge ändern, um zu einem neuen Ziel zu wechseln. Es möchte außerdem die Verbindungen von Benutzern aufrechterhalten, deren DNS-Antworten für das alte Ziel zwischengespeichert sind. Wählen Sie zwei korrekte Maßnahmen für den Umschaltplan aus.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "correct",
  "source": {
    "label": "Bewährte DNS-Verfahren für Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "TTL vor der Umschaltung",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

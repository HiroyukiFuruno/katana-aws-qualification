## fundamentals.domain-dns.checkpoint.resolution.v1
- locale: de
- revision: 2
- correct: A
- asset SHA: b28afb8132b7bb139d29d75075c27313346b66768a7ddfa192b3eb8f12f2476b
- question SHA: 4298e5ce13e1dcbe5073d55e3c46189a62138d4de9873270d2be297a49571772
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.resolution.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "Bis DNS den zum Domänennamen gehörenden Datensatz zurückgibt",
  "prompt": "Ein Netzwerkadministrator untersucht, warum internal.example.com von einer EC2-Instance in der VPC nicht aufgelöst werden kann. Wählen Sie eine Information aus, die zuerst überprüft werden soll.",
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
      "text": "Die Zuordnung zwischen der abfragenden VPC und der privaten gehosteten Zone sowie den Datensatznamen überprüfen",
      "explanation": "Damit lassen sich der Suchbereich des Resolvers und der Zielname überprüfen."
    },
    {
      "id": "B",
      "text": "Das Zertifikat neu ausstellen",
      "explanation": "Dies steht nicht direkt mit dem Problem vor der DNS-Auflösung in Zusammenhang."
    },
    {
      "id": "C",
      "text": "Die TTL auf 0 setzen",
      "explanation": "Dadurch wird eine fehlende Zuordnung oder ein fehlender Datensatz nicht behoben."
    },
    {
      "id": "D",
      "text": "Den gleichen Datensatz bedingungslos zur öffentlichen Zone hinzufügen",
      "explanation": "Dadurch wird die Entwurfsgrenze für den privaten Namen verändert."
    }
  ],
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "learning": {
    "reason": "Damit lassen sich der Suchbereich des Resolvers und der Zielname überprüfen.",
    "concept": "Private DNS-Auflösung"
  }
}
```

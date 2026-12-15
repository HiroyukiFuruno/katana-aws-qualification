## fund-dns-107
- locale: de
- revision: 3
- correct: A
- asset SHA: b28afb8132b7bb139d29d75075c27313346b66768a7ddfa192b3eb8f12f2476b
- question SHA: 31c24b89d904f95b49911ebc371d425915838c51b8d186370f42a3b4fafcc67f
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Der autoritative DNS-Server ist auf die Beantwortung von 300 Abfragen beschränkt.",
      "explanation": "Die TTL gibt die Cache-Dauer in Sekunden an. Sie begrenzt nicht die Anzahl der DNS-Abfragen."
    },
    {
      "id": "B",
      "text": "Der rekursive DNS-Resolver kann die Antwort normalerweise bis zu 300 Sekunden lang im Cache speichern.",
      "explanation": "Nach Ablauf der gecachten Antwort ruft der Resolver den Datensatz erneut ab, wenn er eine neue Abfrage beantworten muss."
    },
    {
      "id": "C",
      "text": "Die TTL ist unabhängig von der HTTP-Antwortzeit des Webservers.",
      "explanation": "Die TTL gibt an, wie lange eine DNS-Antwort gecacht werden darf. Sie misst nicht, wie schnell ein Webserver auf HTTP-Anfragen antwortet."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-107",
  "objectiveId": "ttl",
  "prompt": "Ein Website-Betreiber legt die TTL des A-Datensatzes der Website auf 300 fest. Ein von Besuchern verwendeter rekursiver DNS-Resolver ruft diesen Datensatz ab. Welche Aussage zur TTL ist falsch?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Bewährte DNS-Verfahren für Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "Bedeutung der TTL",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

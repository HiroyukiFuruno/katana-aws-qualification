## fund-dns-108
- locale: de
- revision: 2
- correct: B
- asset SHA: b28afb8132b7bb139d29d75075c27313346b66768a7ddfa192b3eb8f12f2476b
- question SHA: 0968ab40e07b68e30f4c85bc76e48eb18e93515d5c24f37b3bb6ff6cf95ab789
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html=>https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: hosted zoneを変えても authoritative dataとresolver cacheを混同しない。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Die CloudFront-Ursprungseinstellungen prüfen, um sicherzustellen, dass Zielhostname, Protokoll und Port korrekt sind.",
      "explanation": "Da die Anfrage vom Client aus CloudFront erreicht hat, die Verbindungsbedingungen von CloudFront zum Ursprung untersuchen."
    },
    {
      "id": "B",
      "text": "Den von Clients verwendeten DNS-Eintrag neu erstellen und die Kommunikation von CloudFront zum Ursprung nicht untersuchen.",
      "explanation": "Der von den Clients verwendete Name wurde bereits erfolgreich aufgelöst. Um die Ursache des 502 zu untersuchen, müssen die Antworten von CloudFront und vom Ursprung geprüft werden."
    },
    {
      "id": "C",
      "text": "Den Zeitpunkt des Auftretens und die Anfragekennung aufzeichnen und anschließend die CloudFront-Antwort mit den Aufzeichnungen auf der Ursprungsseite abgleichen.",
      "explanation": "Die Aufzeichnung der betreffenden Anfrage zu verfolgen hilft einzugrenzen, ob sie das Ziel erreicht hat und welche Seite die Antwort zurückgegeben hat."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-dns-108",
  "objectiveId": "boundary",
  "prompt": "Eine für das Web zuständige Person hat bestätigt, dass der Hostname der Bestellwebsite wie erwartet zu CloudFront aufgelöst wird. Der Browser erhält von CloudFront HTTP 502. Wählen Sie einen falschen Untersuchungsansatz für diese Phase aus.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "boundary",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon-Route-53-Konzepte",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html"
  },
  "title": "DNS und HTTP",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

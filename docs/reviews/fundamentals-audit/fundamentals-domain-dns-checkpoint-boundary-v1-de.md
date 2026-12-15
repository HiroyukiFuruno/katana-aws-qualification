## fundamentals.domain-dns.checkpoint.boundary.v1
- locale: de
- revision: 2
- correct: D
- asset SHA: b28afb8132b7bb139d29d75075c27313346b66768a7ddfa192b3eb8f12f2476b
- question SHA: 7bd26d1aabb85cd78f1d781babc69c8ccbd8d5c27008b41911b53b4f72f0ce51
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。 AWS CloudFront CNAME/HTTPS補助資料で証明書名・期限/HTTPS要件の直接事実を確認し、DNS/TLS診断の設問適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: DNS成功後のTLS/証明書条件を変えてもDNS層と証明書層を分離して診断する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.boundary.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "Namensauflösung und Fehler nach der Verbindung unterscheiden",
  "prompt": "Ein Betriebsingenieur hat mit dig bestätigt, dass die Bestellseite in die erwartete IP-Adresse aufgelöst wird. Der Browser zeigt bei der HTTPS-Verbindung einen Zertifikatsfehler an. Wählen Sie den nächsten Schritt zur Fehlerbehebung aus.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "boundary",
  "sectionId": "boundary",
  "application": "integrate",
  "correct": [
    "D"
  ],
  "choices": [
    {
      "id": "A",
      "text": "DNS-Datensatz löschen",
      "explanation": "Dadurch wird die Namensauflösung unterbrochen."
    },
    {
      "id": "B",
      "text": "TTL verkürzen",
      "explanation": "Dadurch wird der vorhandene Zertifikatsfehler nicht behoben."
    },
    {
      "id": "C",
      "text": "Route 53 stoppen",
      "explanation": "Dadurch lässt sich kein Problem außerhalb von DNS isolieren."
    },
    {
      "id": "D",
      "text": "Namen, Gültigkeitsdauer und TLS-Einstellungen des vom Ziel präsentierten Zertifikats prüfen",
      "explanation": "Damit wird die TLS-Verantwortung nach erfolgreicher DNS-Auflösung überprüft."
    }
  ],
  "source": {
    "label": "Route-53-Health Checks und Routing",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
  },
  "learning": {
    "reason": "Damit wird die TLS-Verantwortung nach erfolgreicher DNS-Auflösung überprüft.",
    "concept": "DNS und TLS"
  }
}
```

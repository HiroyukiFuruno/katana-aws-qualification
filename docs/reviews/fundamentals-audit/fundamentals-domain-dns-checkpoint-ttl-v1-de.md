## fundamentals.domain-dns.checkpoint.ttl.v1
- locale: de
- revision: 2
- correct: B
- asset SHA: b28afb8132b7bb139d29d75075c27313346b66768a7ddfa192b3eb8f12f2476b
- question SHA: 1088cdc08a1425c3979ebeccc5ee379e4d9e8f6e2ed78188b711aa70034a474f
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: TTLを変えてもcache残存と変更反映遅延を考慮する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.ttl.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "TTL ist die Zeit, während der ein Cache eine Antwort behalten kann",
  "prompt": "Nachdem ein DNS-Administrator das Ziel umgeschaltet hat, verbinden sich einige Benutzer weiterhin mit der alten IP-Adresse. Wählen Sie einen Grund aus, warum die Verkürzung der TTL zu diesem Zeitpunkt die alte Antwort nicht sofort verschwinden lässt.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "ttl",
  "sectionId": "ttl",
  "application": "apply",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Route 53 lehnt die Änderung ab",
      "explanation": "Das bedeutet nicht zwangsläufig, dass die Änderung abgelehnt wurde."
    },
    {
      "id": "B",
      "text": "Der Resolver cached die vorhandene Antwort gemäß der alten TTL",
      "explanation": "Vorhandene Caches bleiben erhalten, bis die alte TTL abläuft."
    },
    {
      "id": "C",
      "text": "A-Datensätze können nicht geändert werden",
      "explanation": "A-Datensätze können ebenfalls geändert werden."
    },
    {
      "id": "D",
      "text": "Das TLS-Zertifikat legt DNS fest",
      "explanation": "TLS und DNS-Caching sind voneinander getrennt."
    }
  ],
  "source": {
    "label": "Route-53-DNS-Einstellungen sind nicht wirksam",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
  },
  "learning": {
    "reason": "Vorhandene Caches bleiben erhalten, bis die alte TTL abläuft.",
    "concept": "Auswirkungen der TTL-Änderung"
  }
}
```

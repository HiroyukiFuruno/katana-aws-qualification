## fund-dns-109
- locale: de
- revision: 2
- correct: B,C
- asset SHA: b28afb8132b7bb139d29d75075c27313346b66768a7ddfa192b3eb8f12f2476b
- question SHA: ca07d93986fd42b5a9fd02d1ea56667a98c50b03e15f32c9aac2bbf896788096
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: routing policyを変えても weighted/latency/failoverの選択条件を分離する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "TLS als fehlerfrei behandeln, weil DNS fehlerfrei ist",
      "explanation": "DNS-Antworten und die Zertifikatsprüfung sind voneinander getrennt."
    },
    {
      "id": "B",
      "text": "Den Inhalt der Zustandsprüfungsanforderung und die Überwachungsbedingungen überprüfen",
      "explanation": "Ermitteln, was die Zustandsprüfung überprüft."
    },
    {
      "id": "C",
      "text": "Die Bedingungen der Zustandsprüfung sowie den Zertifikatsnamen, das Ablaufdatum und die TLS-Einstellungen getrennt überprüfen",
      "explanation": "Dadurch werden die Zuständigkeiten der Überwachung und von TLS getrennt."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-109",
  "objectiveId": "boundary",
  "prompt": "Obwohl die Route-53-Zustandsprüfung fehlerfrei ist, erhalten Benutzer TLS-Fehler. Wählen Sie zwei zu überprüfende Punkte aus.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "boundary",
  "selectionPolarity": "correct",
  "source": {
    "label": "Route-53-Zustandsprüfungen und Routing",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
  },
  "title": "Umfang der Zustandsprüfung",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

## fund-network-107
- locale: de
- revision: 2
- correct: A,B
- asset SHA: fd4af43c9cb9f308beddf542c5df9ab37516c78a8dfc24732b153664338cdac5
- question SHA: ef7f549d0710255840bae2bf3ef3d06f0c6d2c4a330324734593ca41225464ea
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html|https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: Route 53公式本文でHTTP/HTTPSはTCP接続後に要求を送ること、HTTPSはTLSを要求することを確認。ACM公式本文で証明書識別・チェーンを確認し、最初の失敗段階の特定は推論として分離。
- support: Route 53公式本文でHTTP/HTTPSはTCP接続後に要求を送ること、HTTPSはTLSを要求することを確認。ACM公式本文で証明書識別・チェーンを確認し、最初の失敗段階の特定は推論として分離。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "Der abgefragte Name und die von DNS zurückgegebene IP-Adresse",
      "explanation": "Richtig. Dadurch wird das Ziel der nachfolgenden Kommunikation festgelegt."
    },
    {
      "id": "B",
      "text": "Wie weit die Kommunikation bei TCP-Verbindung, TLS-Überprüfung und HTTP-Antwort gelangt ist",
      "explanation": "Richtig. Dadurch lässt sich die erste Fehlerphase eingrenzen."
    },
    {
      "id": "C",
      "text": "Das Ergebnis der Freigabe aller Ports, weil die Ursache unbekannt war",
      "explanation": "Die Freigabe aller Ports verringert die Sicherheit und macht die Diagnosebelege unklar."
    },
    {
      "id": "D",
      "text": "Nur aufzeichnen, ob der Vorgang erfolgreich war, ohne Name oder Port zu protokollieren",
      "explanation": "Ohne Reproduktionsbedingungen können die Ergebnisse nach einer Änderung nicht verglichen werden."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-network-107",
  "objectiveId": "diagnosis",
  "prompt": "Ein Benutzer kann die Bestellwebsite orders.example nicht öffnen. Der Betrieb weiß noch nicht, in welcher Kommunikationsphase das Problem aufgetreten ist. Wählen Sie zwei Informationen für die erste Eingrenzung aus.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon VPC-Sicherheitsgruppenregeln",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Schrittweise Diagnose",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

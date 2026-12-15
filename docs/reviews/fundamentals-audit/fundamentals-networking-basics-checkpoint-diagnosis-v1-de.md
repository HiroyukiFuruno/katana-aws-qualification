## fundamentals.networking-basics.checkpoint.diagnosis.v1
- locale: de
- revision: 2
- correct: A
- asset SHA: fd4af43c9cb9f308beddf542c5df9ab37516c78a8dfc24732b153664338cdac5
- question SHA: 8b9c68d5e02d751482c61b10dc6467cde3c73ea6b82f9db9af20c8b3e42ea76f
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9525.html=>https://www.rfc-editor.org/rfc/rfc9525.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.diagnosis.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "Wählen Sie die nächste Phase anhand von Belegen statt anhand von Änderungen",
  "prompt": "Ein Benutzer öffnet orders.example im Browser. Der Browser meldet, dass der Name des vom Server präsentierten TLS-Zertifikats nicht mit dem Ziel übereinstimmt. Eine HTTP-Antwort wurde nicht erhalten. Welche Informationen sollten abgeglichen werden?",
  "choices": [
    {
      "id": "A",
      "text": "orders.example, das der Browser angefordert hat, und die Subject Alternative Names (SANs) des präsentierten Zertifikats.",
      "explanation": "Prüfen Sie, ob das tatsächlich präsentierte Zertifikat den Hostnamen des Ziels abdeckt."
    },
    {
      "id": "B",
      "text": "Nur die Gültigkeitsdauer des Zertifikats und die Uhrzeit des Browsers.",
      "explanation": "Die Prüfung des Gültigkeitszeitraums zeigt nicht, ob das Zertifikat den Hostnamen des Ziels enthält."
    },
    {
      "id": "C",
      "text": "Den HTTP-404-Antworttext und die Seitenliste des Webservers.",
      "explanation": "Die TLS-Verbindung wurde vorher beendet, daher wurde kein HTTP-Antworttext empfangen."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS Certificate Manager User Guide",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "diagnosis",
  "objectiveId": "diagnosis",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

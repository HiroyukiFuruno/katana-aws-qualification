## fundamentals.networking-basics.checkpoint.http-tls.v1
- locale: de
- revision: 2
- correct: A
- asset SHA: fd4af43c9cb9f308beddf542c5df9ab37516c78a8dfc24732b153664338cdac5
- question SHA: 293fa3db6dcc5052f9e1334276bc5a8c86073e14d2d69dae273e460c1078bed1
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html|https://www.rfc-editor.org/rfc/rfc9846.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html=>https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9846.html=>https://www.rfc-editor.org/rfc/rfc9846.html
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
  "id": "fundamentals.networking-basics.checkpoint.http-tls.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "TLS verarbeitet den Kommunikationskanal, während HTTP die Anwendungssemantik verarbeitet",
  "prompt": "Ein Benutzer öffnet /products/42 auf einer Produktwebsite. Die TLS-Verbindung wird hergestellt und der Webserver der Website gibt HTTP 404 zurück. Wo sollte der Administrator zuerst suchen?",
  "choices": [
    {
      "id": "A",
      "text": "Ob für /products/42 ein Routing vorhanden ist und die angeforderte Produktseite existiert.",
      "explanation": "HTTP 404 ist das Ergebnis einer Antwort des Servers auf eine HTTP-Anfrage. Prüfen Sie die Zuordnung des angeforderten Pfads und die betreffende Produktseite."
    },
    {
      "id": "B",
      "text": "Die Gültigkeitsdauer und die ausstellende Stelle des TLS-Zertifikats.",
      "explanation": "TLS wurde erfolgreich hergestellt. Daher ist dies nicht der erste Prüfpunkt für den HTTP-404-Fehler."
    },
    {
      "id": "C",
      "text": "Ob der Browser die DNS-Namensauflösung nicht durchführen konnte.",
      "explanation": "Der Server, der die HTTP-Antwort liefert, wurde erreicht. Ein Fehler bei der Namensauflösung ist daher nicht die erste Hypothese."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS Certificate Manager-Benutzerhandbuch",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "http-tls",
  "objectiveId": "http-tls",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

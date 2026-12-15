## fund-network-104
- locale: de
- revision: 3
- correct: A
- asset SHA: fd4af43c9cb9f308beddf542c5df9ab37516c78a8dfc24732b153664338cdac5
- question SHA: 345aed9d4745dd272bf7f711d2c4624ea9106e842bccd90aba39fdd95b291d54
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
      "text": "Die TLS-Verbindung wurde hergestellt, und die Seite, die die HTTP-Antwort zurückgegeben hat, gab an, dass die angeforderte Ressource nicht gefunden wurde.",
      "explanation": "Richtig. 404 ist eine HTTP-Antwort und kein TLS-Fehler."
    },
    {
      "id": "B",
      "text": "Die TLS-Zertifikatsprüfung ist fehlgeschlagen, weil ein 404 aufgetreten ist",
      "explanation": "Der Empfang eines HTTP-Status 404 bedeutet normalerweise, dass die TLS-Phase abgeschlossen wurde."
    },
    {
      "id": "C",
      "text": "Eine ausschließliche Änderung von DNS wird den 404 immer beheben",
      "explanation": "Die HTTP-Routing-Konfiguration oder Anwendungsressourcen nach erfolgreicher DNS-Auflösung können die Ursache sein."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-104",
  "objectiveId": "http-tls",
  "prompt": "Ein Entwickler, der eine Verbindung in einem Browser überprüft, erhält nach Abschluss des TLS-Handshakes den HTTP-Status 404. Wählen Sie eine Schlussfolgerung aus, die sich daraus ableiten lässt.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "http-tls",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Certificate Manager-Benutzerhandbuch",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "title": "TLS und HTTP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

## fund-network-106
- locale: de
- revision: 2
- correct: B
- asset SHA: fd4af43c9cb9f308beddf542c5df9ab37516c78a8dfc24732b153664338cdac5
- question SHA: 0ea1ac1400ad4516cdf5c0969000347521b8eafa821960854aabe1c6c2005c67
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
      "text": "Das HTTP-Routing der Anwendung oder des Reverse-Proxys überprüfen",
      "explanation": "404 ist ein Punkt, der bei der Ressourcensuche auf der HTTP-Ebene untersucht werden muss."
    },
    {
      "id": "B",
      "text": "Daraus schließen, dass die Deaktivierung von TLS garantiert dazu führt, dass die HTTP-Ressource gefunden wird",
      "explanation": "Richtig. Die Deaktivierung von TLS korrigiert weder den HTTP-Pfad noch das Routing."
    },
    {
      "id": "C",
      "text": "Den angeforderten Pfad und die HTTP-Methode aufzeichnen",
      "explanation": "Dadurch lassen sich die Reproduktionsbedingungen auf der HTTP-Seite festlegen."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-106",
  "objectiveId": "http-tls",
  "prompt": "Ein Mitglied des Betriebsteams untersucht eine Bestell-API. Der TLS-Handshake wurde erfolgreich abgeschlossen und GET /orders gibt den HTTP-Status 404 zurück. Wählen Sie bei der Untersuchung der Ursache eine falsche Einschätzung aus.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "http-tls",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Certificate Manager-Benutzerhandbuch",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "title": "Verantwortung von HTTP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

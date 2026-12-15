## fund-network-103
- locale: de
- revision: 3
- correct: B
- asset SHA: fd4af43c9cb9f308beddf542c5df9ab37516c78a8dfc24732b153664338cdac5
- question SHA: e62f44c48f97329e3f8b041454dc4d23aba22faa2bc5e2520f50d04b8090265f
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://www.rfc-editor.org/rfc/rfc768.html|https://www.rfc-editor.org/rfc/rfc9293.html|https://www.rfc-editor.org/rfc/rfc9846.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://www.rfc-editor.org/rfc/rfc768.html=>https://www.rfc-editor.org/rfc/rfc768.html|https://www.rfc-editor.org/rfc/rfc9293.html=>https://www.rfc-editor.org/rfc/rfc9293.html|https://www.rfc-editor.org/rfc/rfc9846.html=>https://www.rfc-editor.org/rfc/rfc9846.html
- AWS reachability: HTTP 200; redirect:error verified
- support: RFC 768本文でUDPが配送・重複保護・順序を保証しないこと、RFC 9293本文でTCPの信頼性・順序付きbyte streamを確認。AWS security group資料は通信許可の直接事実を支持し、ライブ音声/ファイル配布への適用は推論として分離した。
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
      "text": "Legen Sie für Live-Anzeige und Dateiverteilung jeweils fest, wie viel Verlust und Wartezeit auf eine erneute Übertragung toleriert werden können.",
      "explanation": "Die Prioritäten für Latenz und Datenintegrität unterscheiden sich je nach Anwendungsfall."
    },
    {
      "id": "B",
      "text": "Durch die Anwendung von TLS werden Verluste und die Reihenfolge automatisch gelöst, daher muss die Kommunikationsmethode nicht separat geprüft werden.",
      "explanation": "Verschlüsselung und Übermittlungseigenschaften sind voneinander getrennt. Anhand der Verwendung von TLS allein lässt sich nicht bestimmen, ob die Übermittlung für den Anwendungsfall geeignet ist."
    },
    {
      "id": "C",
      "text": "Wählen Sie für die Dateiverteilung eine Methode, mit der überprüft werden kann, ob der empfangene Inhalt mit den ursprünglichen Daten übereinstimmt.",
      "explanation": "Wenn Verluste nicht zulässig sind, muss die Integrität des empfangenen Ergebnisses überprüft werden."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-103",
  "objectiveId": "transport",
  "prompt": "Ein Entwickler untersucht, ob für Live-Anzeige und Dateiverteilung eine gemeinsame Kommunikationsmethode verwendet werden kann. Die Auswirkungen fehlender Daten und die verfügbare Wartezeit auf eine erneute Übertragung unterscheiden sich je nach Anwendungsfall. Wählen Sie eine falsche Aussage zur Auswahl einer Kommunikationsmethode aus.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon-VPC-Sicherheitsgruppenregeln",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Auswahl der Methode",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

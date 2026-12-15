## fund-network-102
- locale: de
- revision: 2
- correct: B,C
- asset SHA: fd4af43c9cb9f308beddf542c5df9ab37516c78a8dfc24732b153664338cdac5
- question SHA: 51f4406244a9b22bdcaaf7fc71a4bc2b7375f024c3b97244324c0644db1d6d91
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://www.rfc-editor.org/rfc/rfc768.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://www.rfc-editor.org/rfc/rfc768.html=>https://www.rfc-editor.org/rfc/rfc768.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: RFC 768本文でUDPの配送・重複保護非保証、順序付き信頼配送にはTCPを使うこと、ポートがプロセス識別であることを確認。ライブ音声への適用は推論として分離。
- support: RFC 768本文を確認: UDPは配送・重複保護を保証せず、順序付き信頼配送にはTCPを使う。ポートは送受信プロセス識別であり、ライブ音声への適用は推論として分離。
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
      "text": "Bei der Verwendung von UDP muss festgelegt werden, wo die Behandlung von Reihenfolge, erneuter Übertragung und Verlust erfolgt.",
      "explanation": "Die Anwendung legt die erforderliche Reihenfolgeverwaltung und das Verhalten bei fehlenden Daten fest."
    },
    {
      "id": "B",
      "text": "UDP garantiert immer die Reihenfolge und erneute Übertragung, daher ist kein zusätzliches Design erforderlich.",
      "explanation": "UDP bietet solche Garantien nicht."
    },
    {
      "id": "C",
      "text": "Durch Ändern der Portnummer erhält man eine Übertragungsgarantie.",
      "explanation": "Ein Port identifiziert einen Dienst; er ändert die Übertragungsgarantie nicht."
    },
    {
      "id": "D",
      "text": "Da weiteres Warten auf Audio nach Ablauf der Wiedergabefrist die Latenz erhöht, sollte auch ein Design erwogen werden, das fehlendes Audio zulässt.",
      "explanation": "Bei Live-Audio müssen sowohl das Warten auf abgelaufenes Audio als auch die Auswirkungen fehlenden Audios berücksichtigt werden."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-network-102",
  "objectiveId": "transport",
  "prompt": "Ein Übertragungsverantwortlicher erwägt eine Konfiguration, die UDP für Live-Audio verwendet. Verspätet eintreffendes altes Audio hat nur einen geringen Wert, und das Verhalten bei Verlust wird von der Anwendung bestimmt. Wählen Sie zwei falsche Aussagen zu Entscheidungen bei der Verwendung von UDP aus.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon-VPC-Sicherheitsgruppenregeln",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Verantwortung von UDP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

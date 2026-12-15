## fund-network-101
- locale: de
- revision: 4
- correct: B
- asset SHA: fd4af43c9cb9f308beddf542c5df9ab37516c78a8dfc24732b153664338cdac5
- question SHA: 158ad0b6c84e344f24ba190f4c9577a2b4c4193600f5ed2471b107d08a20e8b7
- source URLs: https://www.rfc-editor.org/rfc/rfc9293.html
- AWS URL: https://www.rfc-editor.org/rfc/rfc9293.html
- display URL: https://www.rfc-editor.org/rfc/rfc9293.html
- display sources: https://www.rfc-editor.org/rfc/rfc9293.html=>https://www.rfc-editor.org/rfc/rfc9293.html
- AWS reachability: original RFC source remains partial; canonical supplemental URL recorded
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。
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
      "text": "TCP stellt zuerst eine Verbindung zum Kommunikationspartner her und tauscht anschließend die Bytefolge aus.",
      "explanation": "Die Bytefolge wird zwischen den beiden verbundenen Endpunkten übertragen."
    },
    {
      "id": "B",
      "text": "Wenn die Übertragung über TCP bestätigt wurde, kann daraus geschlossen werden, dass die Bestellung erfolgreich registriert wurde.",
      "explanation": "Die Bestätigung der Übertragung garantiert nicht, dass die Anwendung die Bestellung erfolgreich registriert hat."
    },
    {
      "id": "C",
      "text": "TCP verwaltet die Reihenfolge und überträgt verlorene Daten erneut.",
      "explanation": "TCP übergibt der empfangenden Anwendung eine geordnete Bytefolge."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-101",
  "objectiveId": "transport",
  "prompt": "Ein Entwickler eines Bestelldienstes verwendet TCP, damit der Server die vom Client gesendete Bytefolge in der richtigen Reihenfolge empfängt. Wählen Sie in Bezug auf den von TCP garantierten Umfang eine falsche Aussage aus.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "RFC 9293: Transmission Control Protocol (TCP)",
    "url": "https://www.rfc-editor.org/rfc/rfc9293.html"
  },
  "title": "Eigenschaften von TCP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

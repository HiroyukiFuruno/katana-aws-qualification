## fundamentals.networking-basics.checkpoint.transport.v1
- locale: de
- revision: 2
- correct: A
- asset SHA: fd4af43c9cb9f308beddf542c5df9ab37516c78a8dfc24732b153664338cdac5
- question SHA: b1b6ca8783ad486f47a5bd011081490c748a1089862c3fc58f410b6ec001df42
- source URLs: https://www.rfc-editor.org/rfc/rfc768|https://www.rfc-editor.org/info/rfc768/
- AWS URL: https://www.rfc-editor.org/rfc/rfc768
- display URL: https://www.rfc-editor.org/rfc/rfc768.html
- display sources: https://www.rfc-editor.org/rfc/rfc768=>https://www.rfc-editor.org/rfc/rfc768.html
- AWS reachability: original RFC source remains partial; canonical supplemental URL recorded
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。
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
  "id": "fundamentals.networking-basics.checkpoint.transport.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "TCP oder UDP danach auswählen, wo die Verantwortung für die Zustellung liegt",
  "prompt": "Ein Entwickler überträgt Live-Audio und bevorzugt eine fortlaufende Wiedergabe gegenüber verspätet eintreffendem altem Audio. Die Anwendung kann festlegen, wie fehlende Pakete behandelt werden. Welche Wahl ist geeignet?",
  "choices": [
    {
      "id": "A",
      "text": "UDP in Betracht ziehen und die Anpassung der Empfangsreihenfolge sowie die Wiedergabe bei Verlust in der Anwendung entwerfen.",
      "explanation": "UDP garantiert weder Zustellung noch Reihenfolge. Die Anwendung legt daher eine an die Gültigkeitsdauer angepasste Verlustbehandlung und Neuordnung fest."
    },
    {
      "id": "B",
      "text": "TCP wählen und davon ausgehen, dass die erneute Übertragung verspäteter Daten die Wiedergabezeit nicht beeinflusst.",
      "explanation": "Bei TCP kann auf die erneute Übertragung eines verlorenen Abschnitts gewartet werden. Daher muss die Wahl mit den Anforderungen an die Wiedergabeverzögerung abgeglichen werden."
    },
    {
      "id": "C",
      "text": "UDP wählen und davon ausgehen, dass die Sendereihenfolge erhalten bleibt, wenn in Empfangsreihenfolge abgespielt wird.",
      "explanation": "UDP garantiert nicht, dass Datagramme in der Sendereihenfolge eintreffen."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "RFC 768 — User Datagram Protocol",
    "url": "https://www.rfc-editor.org/rfc/rfc768"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "transport",
  "objectiveId": "transport",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

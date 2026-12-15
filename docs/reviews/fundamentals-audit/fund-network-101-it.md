## fund-network-101
- locale: it
- revision: 4
- correct: B
- asset SHA: 364af5d7d4f2f95f163dec1b1a9eb828452457d27ec09c1bbb05aba3b9c3d8a7
- question SHA: 588d6f6293c5e77beb2b17bdb754e6e4f5dc96d98c3a663e46d453d1c3b6004e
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "TCP stabilisce una connessione con il peer prima di scambiare la sequenza di byte.",
      "explanation": "La sequenza di byte viene trasferita tra i due endpoint connessi."
    },
    {
      "id": "B",
      "text": "Se la trasmissione tramite TCP viene confermata, si può concludere che l’ordine è stato registrato correttamente.",
      "explanation": "La conferma del trasferimento non garantisce che l’applicazione abbia registrato correttamente l’ordine."
    },
    {
      "id": "C",
      "text": "TCP gestisce l’ordine e ritrasmette i dati persi.",
      "explanation": "Consegna una sequenza di byte ordinata all’applicazione ricevente."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-101",
  "objectiveId": "transport",
  "prompt": "Uno sviluppatore di un servizio per gli ordini usa TCP affinché il server riceva nell’ordine corretto la sequenza di byte inviata dal client. Per quanto riguarda ciò che TCP garantisce, seleziona un’affermazione errata.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "RFC 9293: Transmission Control Protocol (TCP)",
    "url": "https://www.rfc-editor.org/rfc/rfc9293.html"
  },
  "title": "Caratteristiche di TCP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

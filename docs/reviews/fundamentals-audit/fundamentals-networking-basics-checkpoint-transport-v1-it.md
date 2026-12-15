## fundamentals.networking-basics.checkpoint.transport.v1
- locale: it
- revision: 2
- correct: A
- asset SHA: 364af5d7d4f2f95f163dec1b1a9eb828452457d27ec09c1bbb05aba3b9c3d8a7
- question SHA: 72ab1aae9fbc8d58254487fb43832b7e0f4490a614ce15814ac3bd3868b01193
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.transport.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "Scegliere TCP o UDP in base a dove collocare la responsabilità della consegna",
  "prompt": "Uno sviluppatore trasmette audio in diretta e preferisce la continuità della riproduzione alla ricezione tardiva di audio vecchio. L’applicazione può decidere come trattare i pacchetti mancanti. Quale scelta è appropriata?",
  "choices": [
    {
      "id": "A",
      "text": "Valutare UDP e progettare nell’applicazione il riordino in ricezione e la riproduzione in caso di perdita.",
      "explanation": "UDP non garantisce né consegna né ordine. L’applicazione decide quindi come gestire perdite e riordino in base alla validità temporale."
    },
    {
      "id": "B",
      "text": "Scegliere TCP e presumere che la ritrasmissione dei dati in ritardo non influisca sui tempi di riproduzione.",
      "explanation": "Con TCP si può attendere la ritrasmissione di una sezione persa; la scelta va confrontata con i requisiti di latenza della riproduzione."
    },
    {
      "id": "C",
      "text": "Scegliere UDP e presumere che l’ordine di invio venga mantenuto se si riproduce nell’ordine di ricezione.",
      "explanation": "UDP non garantisce che i datagrammi arrivino nell’ordine di invio."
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

## fund-network-101
- locale: es
- revision: 4
- correct: B
- asset SHA: 87a3481076cb691706d4653705cbad33f0ecb50c87b99c465faa42b52464b594
- question SHA: cfffd1d17495d750586b67f211e66c025fdb40402aa8a5ee24c68d4b874cc347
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "TCP establece una conexión con el par antes de intercambiar la secuencia de bytes.",
      "explanation": "La secuencia de bytes se transfiere entre los dos extremos conectados."
    },
    {
      "id": "B",
      "text": "Si se confirma la transmisión mediante TCP, se puede concluir que el pedido se ha registrado correctamente.",
      "explanation": "La confirmación de la transferencia no garantiza que la aplicación haya registrado correctamente el pedido."
    },
    {
      "id": "C",
      "text": "TCP gestiona el orden y retransmite los datos perdidos.",
      "explanation": "Entrega una secuencia de bytes ordenada a la aplicación receptora."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-101",
  "objectiveId": "transport",
  "prompt": "Un desarrollador de un servicio de pedidos utiliza TCP para que el servidor reciba en orden la secuencia de bytes enviada por el cliente. En cuanto a lo que garantiza TCP, seleccione una afirmación incorrecta.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "RFC 9293: Transmission Control Protocol (TCP)",
    "url": "https://www.rfc-editor.org/rfc/rfc9293.html"
  },
  "title": "Características de TCP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

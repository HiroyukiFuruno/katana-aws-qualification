## fundamentals.networking-basics.checkpoint.transport.v1
- locale: es
- revision: 2
- correct: A
- asset SHA: 87a3481076cb691706d4653705cbad33f0ecb50c87b99c465faa42b52464b594
- question SHA: 528d5e39666323e1e000b7e296eb6b966b573be9faf22a0227929ba5ec0e9df8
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.transport.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "Elige TCP o UDP según dónde recaiga la responsabilidad de la entrega",
  "prompt": "Un desarrollador transmite audio en directo y prefiere que la reproducción continúe a recibir tarde audio antiguo. La aplicación puede decidir cómo tratar los paquetes que falten. ¿Qué elección es adecuada?",
  "choices": [
    {
      "id": "A",
      "text": "Considerar UDP y diseñar en la aplicación el ajuste del orden de recepción y la reproducción cuando haya pérdidas.",
      "explanation": "UDP no garantiza la entrega ni el orden. Por tanto, la aplicación decide el tratamiento de pérdidas y la reordenación según la vigencia de los datos."
    },
    {
      "id": "B",
      "text": "Elegir TCP y suponer que la retransmisión de datos retrasados no afectará al tiempo de reproducción.",
      "explanation": "TCP puede esperar la retransmisión de un tramo perdido, por lo que hay que comparar la elección con los requisitos de latencia de reproducción."
    },
    {
      "id": "C",
      "text": "Elegir UDP y suponer que se conserva el orden de envío si se reproduce en orden de recepción.",
      "explanation": "UDP no garantiza que los datagramas lleguen en el orden de envío."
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

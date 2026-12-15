## fundamentals.networking-basics.checkpoint.diagnosis.v1
- locale: es
- revision: 2
- correct: A
- asset SHA: 87a3481076cb691706d4653705cbad33f0ecb50c87b99c465faa42b52464b594
- question SHA: f92367693910f252aaed2694facb32fd707b00aabad79ee2ffb8638a7d6aa923
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9525.html=>https://www.rfc-editor.org/rfc/rfc9525.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。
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
  "id": "fundamentals.networking-basics.checkpoint.diagnosis.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "Elija la siguiente etapa basándose en las pruebas, no en los cambios",
  "prompt": "Al abrir orders.example, el navegador indica que el nombre del certificado TLS presentado por el servidor no coincide con el destino. No se obtuvo respuesta HTTP. ¿Qué información se debe comparar?",
  "choices": [
    {
      "id": "A",
      "text": "orders.example solicitado por el navegador y los nombres alternativos del sujeto (SAN) del certificado presentado.",
      "explanation": "Compruebe que el certificado presentado cubre el nombre de host del destino."
    },
    {
      "id": "B",
      "text": "Solo el periodo de validez del certificado y la hora del navegador.",
      "explanation": "Comprobar el periodo de validez no indica si el certificado contiene el nombre de host del destino."
    },
    {
      "id": "C",
      "text": "El cuerpo de la respuesta HTTP 404 y la lista de páginas del servidor web.",
      "explanation": "La conexión se detuvo durante TLS, por lo que no se recibió el cuerpo de una respuesta HTTP."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS Certificate Manager User Guide",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "diagnosis",
  "objectiveId": "diagnosis",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

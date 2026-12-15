## fundamentals.networking-basics.checkpoint.http-tls.v1
- locale: es
- revision: 2
- correct: A
- asset SHA: 87a3481076cb691706d4653705cbad33f0ecb50c87b99c465faa42b52464b594
- question SHA: 2a75e5dc525ffaa3a5a46aa4eeafbbbfa83eabfa812af90dbf21484087c4c8d5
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.http-tls.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "TLS gestiona el canal de comunicación, mientras que HTTP gestiona la semántica de la aplicación",
  "prompt": "El usuario abre /products/42 en un sitio de productos. La conexión TLS se establece y el servidor web devuelve HTTP 404. ¿Dónde debería buscar primero el operador?",
  "choices": [
    {
      "id": "A",
      "text": "El enrutamiento correspondiente a /products/42 y si existe la página del producto solicitado.",
      "explanation": "HTTP 404 es el resultado de una respuesta del servidor a una solicitud HTTP. Compruebe la asignación de la ruta solicitada y la página del producto."
    },
    {
      "id": "B",
      "text": "La fecha de caducidad y la entidad emisora del certificado TLS.",
      "explanation": "TLS se ha establecido, así que no es el primer punto que comprobar para este HTTP 404."
    },
    {
      "id": "C",
      "text": "Si el navegador no pudo resolver el nombre mediante DNS.",
      "explanation": "Se ha alcanzado el servidor que devuelve la respuesta HTTP. Un fallo de resolución no es la primera hipótesis."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Guía del usuario de AWS Certificate Manager",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "http-tls",
  "objectiveId": "http-tls",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

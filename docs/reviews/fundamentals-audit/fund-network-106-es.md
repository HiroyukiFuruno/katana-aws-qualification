## fund-network-106
- locale: es
- revision: 2
- correct: B
- asset SHA: 87a3481076cb691706d4653705cbad33f0ecb50c87b99c465faa42b52464b594
- question SHA: 22a3eb1feaa22fc808efe3e8113f1c982eb152f0f563a5903f57fce2e36bb3ed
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
      "text": "Comprobar el enrutamiento HTTP de la aplicación o del proxy inverso",
      "explanation": "404 es un elemento que se debe investigar al buscar recursos en la capa HTTP."
    },
    {
      "id": "B",
      "text": "Concluir que deshabilitar TLS garantizará que se encuentre el recurso HTTP",
      "explanation": "Correcto. Deshabilitar TLS no corregirá la ruta ni el enrutamiento HTTP."
    },
    {
      "id": "C",
      "text": "Registrar la ruta solicitada y el método HTTP",
      "explanation": "Esto permite fijar las condiciones de reproducción en el lado HTTP."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-106",
  "objectiveId": "http-tls",
  "prompt": "Un miembro del equipo de operaciones está investigando una API de pedidos. El protocolo de enlace TLS terminó correctamente y GET /orders devuelve HTTP 404. Seleccione un juicio incorrecto al investigar la causa.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "http-tls",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Guía del usuario de AWS Certificate Manager",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "title": "Responsabilidad de HTTP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

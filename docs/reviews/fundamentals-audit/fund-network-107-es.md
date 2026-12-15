## fund-network-107
- locale: es
- revision: 2
- correct: A,B
- asset SHA: 87a3481076cb691706d4653705cbad33f0ecb50c87b99c465faa42b52464b594
- question SHA: c73393c97303d15ea5f5764e62dd994318861b9d1f54a6089b7ba5056af47869
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html|https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: Route 53公式本文でHTTP/HTTPSはTCP接続後に要求を送ること、HTTPSはTLSを要求することを確認。ACM公式本文で証明書識別・チェーンを確認し、最初の失敗段階の特定は推論として分離。
- support: Route 53公式本文でHTTP/HTTPSはTCP接続後に要求を送ること、HTTPSはTLSを要求することを確認。ACM公式本文で証明書識別・チェーンを確認し、最初の失敗段階の特定は推論として分離。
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
      "text": "El nombre consultado y la IP devuelta por DNS",
      "explanation": "Correcto. Esto fija el destino de las comunicaciones posteriores."
    },
    {
      "id": "B",
      "text": "Hasta dónde llegó la comunicación entre la conexión TCP, la validación TLS y la respuesta HTTP",
      "explanation": "Correcto. Esto permite acotar la primera etapa en la que se produjo el fallo."
    },
    {
      "id": "C",
      "text": "El resultado de abrir todos los puertos porque se desconocía la causa",
      "explanation": "Abrir todos los puertos reduce la seguridad y hace ambiguas las evidencias del diagnóstico."
    },
    {
      "id": "D",
      "text": "Registrar solo si tuvo éxito, sin registrar el nombre ni el puerto",
      "explanation": "Sin condiciones de reproducción, no se pueden comparar los resultados después de un cambio."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-network-107",
  "objectiveId": "diagnosis",
  "prompt": "Un usuario no puede abrir el sitio de pedidos orders.example. El personal de operaciones aún no sabe en qué etapa de la comunicación se produjo el problema. Seleccione dos datos para utilizarlos en el diagnóstico inicial.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "correct",
  "source": {
    "label": "Reglas de grupos de seguridad de Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Diagnóstico por etapas",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

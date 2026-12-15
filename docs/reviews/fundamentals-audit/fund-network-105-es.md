## fund-network-105
- locale: es
- revision: 2
- correct: A,B
- asset SHA: 87a3481076cb691706d4653705cbad33f0ecb50c87b99c465faa42b52464b594
- question SHA: 63025e743ae24f66e6166c884a38d2daa88f4cca610125172f4b14e81907c992
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html|https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html|https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: RFC 9525本文でTLSサービス識別とsubjectAltNameによるDNS名照合を確認。ACM公式本文で信頼階層、証明書の有効性、X.509チェーンを確認。HTTP応答なしの適用推論を分離。
- support: RFC 9525本文でTLSサービス識別とsubjectAltNameによるDNS名照合を確認。ACM公式本文で信頼階層、証明書の有効性、X.509チェーンを確認。HTTP応答なしの適用推論を分離。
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
      "text": "Si orders.example está incluido en el SAN (nombre alternativo del sujeto) del certificado.",
      "explanation": "Correcto. Compruebe que el nombre de la conexión coincida con el nombre del certificado."
    },
    {
      "id": "B",
      "text": "El periodo de validez del certificado y la cadena de confianza",
      "explanation": "Correcto. Estas son condiciones para la validación de TLS."
    },
    {
      "id": "C",
      "text": "Solo el cuerpo del HTTP 404",
      "explanation": "Como TLS no se ha completado, el cuerpo HTTP no sirve como material de diagnóstico."
    },
    {
      "id": "D",
      "text": "Solo el formato de respuesta JSON de la aplicación",
      "explanation": "Esto no forma parte de la validación previa del certificado TLS."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-network-105",
  "objectiveId": "http-tls",
  "prompt": "Un miembro del equipo de operaciones informa de que, al conectarse a orders.example en la página de pedidos, el navegador muestra un error que indica que el nombre del certificado no coincide. No se ha recibido ninguna respuesta HTTP. Seleccione dos elementos que se deben comprobar al validar el certificado TLS.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "http-tls",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guía del usuario de AWS Certificate Manager",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "title": "Validación del certificado",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

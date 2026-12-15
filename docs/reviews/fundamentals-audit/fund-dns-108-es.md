## fund-dns-108
- locale: es
- revision: 2
- correct: B
- asset SHA: b8dbfca3c3352599dc2323fbdab2ff7da719ec51c5ef30ad7313ec494d028419
- question SHA: edf6e97dfa09f2ead66be545c266dc79f0b2408a5ae008e18f2795b74663f8c0
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html=>https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: hosted zoneを変えても authoritative dataとresolver cacheを混同しない。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Revisar la configuración del origen de CloudFront para verificar que el nombre de host de destino, el protocolo y el puerto sean correctos.",
      "explanation": "Como la solicitud llegó a CloudFront desde el visor, investigar las condiciones de conexión de CloudFront al origen."
    },
    {
      "id": "B",
      "text": "Volver a crear el registro DNS que utilizan los visores y no investigar la comunicación de CloudFront con el origen.",
      "explanation": "El nombre que utilizan los visores ya se ha resuelto correctamente. Para investigar la causa del 502, compruebe las respuestas de CloudFront y del origen."
    },
    {
      "id": "C",
      "text": "Registrar la hora en que se produjo el problema y el identificador de la solicitud, y comparar después la respuesta de CloudFront con los registros del origen.",
      "explanation": "Seguir el registro de la solicitud correspondiente ayuda a determinar si llegó al destino y qué lado devolvió la respuesta."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-dns-108",
  "objectiveId": "boundary",
  "prompt": "Un responsable web confirmó que el nombre de host del sitio de pedidos se resuelve en CloudFront según lo previsto. El navegador recibe HTTP 502 de CloudFront. Elija un enfoque de investigación incorrecto en esta etapa.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "boundary",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Conceptos de Amazon Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html"
  },
  "title": "DNS y HTTP",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```

## fund-network-110
- locale: es
- revision: 2
- correct: B,D
- asset SHA: 87a3481076cb691706d4653705cbad33f0ecb50c87b99c465faa42b52464b594
- question SHA: 9708320c52489d148dcbf5288ec0daad1d03d8569074f99da16aa8979124aba3
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-route-53.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: Route 53トラブルシューティング本文でDNS設定未反映（リゾルバーキャッシュ、ネームサーバー、同名Hosted Zone）とブラウザの「Server Not Found」（レコード欠落・値誤り）を確認し、health check本文のTCP後HTTP/HTTPSという到達順序と、TLS/HTTP変更でDNS失敗を直せない部分を推論として分離.
- support: Route 53トラブルシューティング本文でDNS設定未反映（リゾルバーキャッシュ、ネームサーバー、同名Hosted Zone）とブラウザの「Server Not Found」（レコード欠落・値誤り）を確認し、health check本文のTCP後HTTP/HTTPSという到達順序と、TLS/HTTP変更でDNS失敗を直せない部分を推論として分離.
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
      "text": "Registra el nombre consultado, el resolvedor en uso y el error devuelto.",
      "explanation": "Esto ayuda a concretar el fallo en la etapa de DNS."
    },
    {
      "id": "B",
      "text": "Concluir que volver a emitir el certificado TLS solucionará necesariamente el fallo de DNS.",
      "explanation": "Correcto. Un certificado TLS no corrige directamente la causa de la resolución DNS."
    },
    {
      "id": "C",
      "text": "Después de corregir la configuración de DNS, vuelve a comprobar la resolución del mismo nombre.",
      "explanation": "Esto verifica el resultado de la corrección en la misma etapa."
    },
    {
      "id": "D",
      "text": "Concluir que corregir primero el error HTTP 404 también hará que la resolución del nombre tenga éxito.",
      "explanation": "Correcto. El proceso se detiene en DNS antes de llegar a HTTP."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-network-110",
  "objectiveId": "diagnosis",
  "prompt": "Un responsable de operaciones confirmó que el nombre del sitio de pedidos no se podía resolver mediante DNS y que el navegador no había obtenido la dirección IP de destino. Selecciona las dos acciones incorrectas en este momento.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Reglas de grupos de seguridad de Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "No confundas las capas",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

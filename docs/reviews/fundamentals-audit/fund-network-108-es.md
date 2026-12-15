## fund-network-108
- locale: es
- revision: 2
- correct: B,D
- asset SHA: 87a3481076cb691706d4653705cbad33f0ecb50c87b99c465faa42b52464b594
- question SHA: 03bece8634d60c390400a3d1d26185ef5e4850a8156f0290cf502b6b62321ea9
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: VPC公式本文でSGがprotocol・port range・source/destinationを制御すること、Route 53公式本文でTCP接続とHTTP/HTTPS要求を区別することを確認。TCP拒否をHTTP障害と断定しない推論を分離。
- support: VPC公式本文でSGがprotocol・port range・source/destinationを制御すること、Route 53公式本文でTCP接続とHTTP/HTTPS要求を区別することを確認。TCP拒否をHTTP障害と断定しない推論を分離。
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
      "text": "Comprobar si el puerto de destino está escuchando y si el puerto está permitido",
      "explanation": "El rechazo indica que se debe comprobar si el servicio está escuchando o cuáles son las condiciones de accesibilidad."
    },
    {
      "id": "B",
      "text": "Decidir que volver a implementar la aplicación HTTP resolverá el problema sin falta",
      "explanation": "Correcto. Las evidencias únicamente de la etapa TCP no permiten determinar que la aplicación HTTP sea la causa."
    },
    {
      "id": "C",
      "text": "Registrar la IP, el puerto y el origen de la conexión",
      "explanation": "Esto es necesario para volver a observar las mismas condiciones."
    },
    {
      "id": "D",
      "text": "Exponer todos los puertos a todos los orígenes sin comprobar el alcance necesario",
      "explanation": "Correcto. Abandonar el principio de privilegio mínimo no permite identificar la causa."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-network-108",
  "objectiveId": "diagnosis",
  "prompt": "El personal de operaciones confirmó que el nombre de la API de pedidos se resuelve en la IP esperada, pero se rechaza la conexión TCP al puerto 443. No hay respuesta HTTP. Seleccione dos enfoques de investigación incorrectos para el siguiente paso.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Reglas de grupos de seguridad de Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Investigación de un rechazo de TCP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

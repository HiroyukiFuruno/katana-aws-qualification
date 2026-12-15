## fund-network-002
- locale: es
- revision: 3
- correct: A
- asset SHA: 87a3481076cb691706d4653705cbad33f0ecb50c87b99c465faa42b52464b594
- question SHA: db081d4a6a458e36a4db34993c85642a1fd3416744b026d1e0e86c9d75d8e513
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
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
      "text": "El permiso para el puerto 443 y la escucha del servicio en ese puerto",
      "explanation": "Correcto. La accesibilidad de la IP y el permiso y la escucha en un puerto específico deben comprobarse por separado."
    },
    {
      "id": "B",
      "text": "Solo el nombre del bucket de S3",
      "explanation": "El nombre del bucket no indica que el servicio de destino esté escuchando en un puerto."
    },
    {
      "id": "C",
      "text": "Solo la rotación de la clave de KMS",
      "explanation": "La administración de claves de KMS no comprueba este punto de entrada del servicio TCP."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-002",
  "objectiveId": "ip-port",
  "prompt": "Un administrador de operaciones está investigando por qué se puede acceder al SSH proporcionado por la misma instancia de EC2, pero no al HTTPS del puerto 443. Después de confirmar que se puede acceder a la dirección, elija el siguiente elemento que se debe investigar.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Reglas de grupos de seguridad de Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Comprobar el punto de entrada del servicio",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

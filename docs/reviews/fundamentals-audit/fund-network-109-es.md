## fund-network-109
- locale: es
- revision: 4
- correct: A,C
- asset SHA: 87a3481076cb691706d4653705cbad33f0ecb50c87b99c465faa42b52464b594
- question SHA: b8606516a82eca6fbca8a2b3e2259fdeb89e782cac60277106f2af0fc60e2905
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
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
      "text": "Volver a probar con el mismo origen, nombre, puerto y solicitud que antes del cambio",
      "explanation": "Correcto. Esto mantiene iguales las condiciones de comparación y valida la hipótesis."
    },
    {
      "id": "B",
      "text": "Finalizar sin conservar la observación porque tuvo éxito una vez",
      "explanation": "Esto no permite distinguir un éxito fortuito de una corrección permanente."
    },
    {
      "id": "C",
      "text": "Comprobar que el acceso esté limitado a los orígenes y puertos necesarios",
      "explanation": "Correcto. Esto confirma que la corrección no creó una nueva exposición excesiva."
    },
    {
      "id": "D",
      "text": "Permitir permanentemente todos los puertos por miedo a que falle",
      "explanation": "Esto elimina el privilegio mínimo y deja poco clara la causa del incidente."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-network-109",
  "objectiveId": "ip-port",
  "prompt": "El personal de operaciones cambió el grupo de seguridad para que se pueda acceder a la instancia EC2 del sitio de pedidos por el puerto 443 desde el origen de monitorización interno. Seleccione dos formas de comprobar el efecto del cambio y el alcance permitido.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Configurar reglas de grupos de seguridad",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html"
  },
  "title": "Validación de la corrección",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

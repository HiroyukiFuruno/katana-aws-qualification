## fundamentals.networking-basics.checkpoint.ip-port.v1
- locale: es
- revision: 2
- correct: A
- asset SHA: 87a3481076cb691706d4653705cbad33f0ecb50c87b99c465faa42b52464b594
- question SHA: 3cd3960d914db13591358d92d2c8fdf22dc35d60cca7cac9dc36318dde208bff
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.ip-port.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "La IP es el destino; el puerto es la entrada al servicio",
  "prompt": "Un operador se conecta desde el mismo dispositivo a una instancia EC2. SSH funciona, pero la conexión HTTPS al puerto TCP 443 agota el tiempo de espera y no llega al procesamiento TLS. ¿Qué combinación debería comprobar primero?",
  "choices": [
    {
      "id": "A",
      "text": "La autorización de entrada del puerto TCP 443 y si el servidor web está escuchando en ese puerto.",
      "explanation": "SSH y HTTPS utilizan puertos distintos. Que SSH funcione no confirma la autorización de TCP 443 ni que el servidor web escuche en él."
    },
    {
      "id": "B",
      "text": "La fecha de caducidad y la entidad emisora del certificado HTTPS.",
      "explanation": "La conexión TCP aún no se ha establecido, por lo que no se ha llegado al procesamiento TLS en el que se presenta el certificado."
    },
    {
      "id": "C",
      "text": "El código de respuesta HTTP y el destino de la redirección.",
      "explanation": "La conexión TCP falla antes de que pueda recibirse una respuesta HTTP."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Reglas de grupos de seguridad de Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "ip-port",
  "objectiveId": "ip-port",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

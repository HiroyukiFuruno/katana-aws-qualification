## fund-network-001
- locale: es
- revision: 3
- correct: A
- asset SHA: 87a3481076cb691706d4653705cbad33f0ecb50c87b99c465faa42b52464b594
- question SHA: df719088e686650c6a269b9eb7e631cc2faff0c3d482322c84ca99e3103817a2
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
      "text": "El punto de entrada del servicio de destino en la misma dirección IP",
      "explanation": "Correcto. El puerto y el protocolo distinguen el punto de entrada del servicio."
    },
    {
      "id": "B",
      "text": "El destino de la red al que llega el paquete",
      "explanation": "La dirección IP se utiliza para identificar el destino."
    },
    {
      "id": "C",
      "text": "El periodo de validez del certificado TLS",
      "explanation": "La fecha de caducidad del certificado es objeto de la validación de TLS."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-001",
  "objectiveId": "ip-port",
  "prompt": "Un responsable de operaciones está comprobando SSH y HTTPS en la misma dirección IP de una única instancia de EC2. Dado que la dirección IP por sí sola no permite distinguirlos, seleccione un elemento que pueda distinguirse mediante el número de puerto.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Reglas de grupos de seguridad de Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Direcciones IP y puertos",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

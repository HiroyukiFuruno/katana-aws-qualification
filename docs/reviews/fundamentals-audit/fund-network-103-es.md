## fund-network-103
- locale: es
- revision: 3
- correct: B
- asset SHA: 87a3481076cb691706d4653705cbad33f0ecb50c87b99c465faa42b52464b594
- question SHA: 23dc2eccbc5bfc9a66afd8efac6aad0c9db763af6db6e02e72ae62f166ebe60f
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://www.rfc-editor.org/rfc/rfc768.html|https://www.rfc-editor.org/rfc/rfc9293.html|https://www.rfc-editor.org/rfc/rfc9846.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://www.rfc-editor.org/rfc/rfc768.html=>https://www.rfc-editor.org/rfc/rfc768.html|https://www.rfc-editor.org/rfc/rfc9293.html=>https://www.rfc-editor.org/rfc/rfc9293.html|https://www.rfc-editor.org/rfc/rfc9846.html=>https://www.rfc-editor.org/rfc/rfc9846.html
- AWS reachability: HTTP 200; redirect:error verified
- support: RFC 768本文でUDPが配送・重複保護・順序を保証しないこと、RFC 9293本文でTCPの信頼性・順序付きbyte streamを確認。AWS security group資料は通信許可の直接事実を支持し、ライブ音声/ファイル配布への適用は推論として分離した。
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
      "text": "Para la visualización en directo y la distribución de archivos, determine por separado cuánto se pueden tolerar la pérdida y la espera de retransmisión.",
      "explanation": "Las prioridades de latencia e integridad de los datos varían según el uso."
    },
    {
      "id": "B",
      "text": "La aplicación de TLS resuelve automáticamente la pérdida y el orden, por lo que no es necesario considerar el método de comunicación por separado.",
      "explanation": "El cifrado y las características de entrega son aspectos distintos. La presencia o ausencia de TLS por sí sola no permite determinar si la entrega es adecuada para el uso."
    },
    {
      "id": "C",
      "text": "Para distribuir archivos, elija un método que permita verificar que el contenido recibido coincide con los datos originales.",
      "explanation": "Cuando la pérdida no es aceptable, verifique la integridad del resultado recibido."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-103",
  "objectiveId": "transport",
  "prompt": "Un desarrollador está investigando si se puede adoptar un método de comunicación común para la visualización en directo y la distribución de archivos. El impacto de la pérdida de datos y el tiempo durante el que se puede esperar una retransmisión varían según el uso. Seleccione una afirmación incorrecta sobre la elección de un método de comunicación.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Reglas de grupos de seguridad de Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Elección del método",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

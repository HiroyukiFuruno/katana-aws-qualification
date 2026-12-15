## fund-network-102
- locale: es
- revision: 2
- correct: B,C
- asset SHA: 87a3481076cb691706d4653705cbad33f0ecb50c87b99c465faa42b52464b594
- question SHA: 14e5d0dc81e98244192204e1b70c4afef4e7f4da425c0f986d3f1a6582355918
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://www.rfc-editor.org/rfc/rfc768.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://www.rfc-editor.org/rfc/rfc768.html=>https://www.rfc-editor.org/rfc/rfc768.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: RFC 768本文でUDPの配送・重複保護非保証、順序付き信頼配送にはTCPを使うこと、ポートがプロセス識別であることを確認。ライブ音声への適用は推論として分離。
- support: RFC 768本文を確認: UDPは配送・重複保護を保証せず、順序付き信頼配送にはTCPを使う。ポートは送受信プロセス識別であり、ライブ音声への適用は推論として分離。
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
      "text": "Al utilizar UDP, determine dónde se gestionarán el orden, la retransmisión y la pérdida.",
      "explanation": "La aplicación determina la ordenación necesaria y el comportamiento cuando faltan datos."
    },
    {
      "id": "B",
      "text": "UDP siempre garantiza el orden y la retransmisión, por lo que no es necesario ningún diseño adicional.",
      "explanation": "UDP no proporciona esas garantías."
    },
    {
      "id": "C",
      "text": "Cambiar el número de puerto proporciona garantías de entrega.",
      "explanation": "El puerto identifica un servicio; no cambia las garantías de entrega."
    },
    {
      "id": "D",
      "text": "Como seguir esperando audio después de que venza su plazo de reproducción aumenta la latencia, también debe considerarse un diseño que permita la pérdida de audio.",
      "explanation": "En el audio en directo, deben considerarse tanto la espera de audio cuyo plazo ha vencido como el impacto de la pérdida de audio."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-network-102",
  "objectiveId": "transport",
  "prompt": "Un responsable de la transmisión está considerando una configuración que utiliza UDP para audio en directo. El audio antiguo que llega tarde tiene poco valor, y el comportamiento cuando faltan datos lo determina la aplicación. Seleccione dos afirmaciones incorrectas sobre las decisiones al utilizar UDP.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Reglas de grupos de seguridad de Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Responsabilidades de UDP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

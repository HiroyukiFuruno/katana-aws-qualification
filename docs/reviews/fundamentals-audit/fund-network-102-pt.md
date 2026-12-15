## fund-network-102
- locale: pt
- revision: 2
- correct: B,C
- asset SHA: 5a5e8a9edb0f56c289c9b6fe3fd49dce8ec43668ed8f6c4491831cff1d8039fd
- question SHA: 2d840784cae8c23547ab549585f140ea2dab262e759ba658187a7761b3dd1849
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "Ao usar UDP, determine onde serão tratados a ordenação, a retransmissão e a perda.",
      "explanation": "O aplicativo determina a ordenação necessária e o comportamento quando há perda de dados."
    },
    {
      "id": "B",
      "text": "O UDP sempre garante ordenação e retransmissão, portanto não é necessário nenhum projeto adicional.",
      "explanation": "O UDP não fornece essas garantias."
    },
    {
      "id": "C",
      "text": "Alterar o número da porta proporciona garantia de entrega.",
      "explanation": "A porta identifica um serviço; ela não altera a garantia de entrega."
    },
    {
      "id": "D",
      "text": "Como continuar aguardando um áudio após o prazo de reprodução aumenta a latência, considere também um projeto que permita a perda de áudio.",
      "explanation": "Para áudio ao vivo, considere tanto esperar por áudio cujo prazo expirou quanto o impacto da perda de áudio."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-network-102",
  "objectiveId": "transport",
  "prompt": "Um responsável pela transmissão está considerando uma configuração que usa UDP para áudio ao vivo. Áudios antigos que chegam atrasados têm pouco valor, e o comportamento quando há perda é definido pelo aplicativo. Selecione duas afirmações incorretas sobre decisões ao usar UDP.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Regras de grupos de segurança do Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Responsabilidade do UDP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

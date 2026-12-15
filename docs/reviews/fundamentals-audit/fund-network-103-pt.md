## fund-network-103
- locale: pt
- revision: 3
- correct: B
- asset SHA: 5a5e8a9edb0f56c289c9b6fe3fd49dce8ec43668ed8f6c4491831cff1d8039fd
- question SHA: 0b79144e27f0471934f3fef51ffc44aa4dadf25c50fcdec3e50c0ed35e682886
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "Para exibição ao vivo e distribuição de arquivos, determine separadamente quanto de perda e de espera por retransmissão pode ser tolerado.",
      "explanation": "As prioridades de latência e integridade dos dados variam conforme o uso."
    },
    {
      "id": "B",
      "text": "A aplicação de TLS resolve automaticamente a perda e a ordenação, portanto não é necessário considerar o método de comunicação separadamente.",
      "explanation": "As características de criptografia e entrega são diferentes. A presença ou ausência de TLS, por si só, não permite determinar se a entrega é adequada ao uso."
    },
    {
      "id": "C",
      "text": "Para distribuir arquivos, escolha um método que permita verificar se o conteúdo recebido corresponde aos dados originais.",
      "explanation": "Quando a perda não é aceitável, verifique a integridade do resultado recebido."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-103",
  "objectiveId": "transport",
  "prompt": "Um desenvolvedor está investigando se é possível adotar um método de comunicação comum para exibição ao vivo e distribuição de arquivos. O impacto da perda de dados e o tempo disponível para aguardar uma retransmissão variam conforme o uso. Selecione uma afirmação incorreta sobre a escolha de um método de comunicação.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Regras de grupos de segurança do Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Escolha do método",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

## fundamentals.networking-basics.checkpoint.transport.v1
- locale: pt
- revision: 2
- correct: A
- asset SHA: 5a5e8a9edb0f56c289c9b6fe3fd49dce8ec43668ed8f6c4491831cff1d8039fd
- question SHA: 951ace043e63f7d155eb802667dec02c17421eacaebec8d9fd2892cd7cbb98b4
- source URLs: https://www.rfc-editor.org/rfc/rfc768|https://www.rfc-editor.org/info/rfc768/
- AWS URL: https://www.rfc-editor.org/rfc/rfc768
- display URL: https://www.rfc-editor.org/rfc/rfc768.html
- display sources: https://www.rfc-editor.org/rfc/rfc768=>https://www.rfc-editor.org/rfc/rfc768.html
- AWS reachability: original RFC source remains partial; canonical supplemental URL recorded
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.transport.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "Escolha TCP ou UDP com base em onde fica a responsabilidade pela entrega",
  "prompt": "Um desenvolvedor transmite áudio ao vivo e prefere a continuidade da reprodução à chegada tardia de áudio antigo. A aplicação pode decidir como tratar pacotes ausentes. Qual escolha é adequada?",
  "choices": [
    {
      "id": "A",
      "text": "Considerar UDP e projetar na aplicação o ajuste da ordem de recebimento e a reprodução em caso de perda.",
      "explanation": "O UDP não garante entrega nem ordem. Portanto, a aplicação define o tratamento de perdas e a reordenação de acordo com a validade dos dados."
    },
    {
      "id": "B",
      "text": "Escolher TCP e presumir que a retransmissão de dados atrasados não afetará o tempo de reprodução.",
      "explanation": "O TCP pode aguardar a retransmissão de uma parte perdida; a escolha deve ser comparada aos requisitos de latência da reprodução."
    },
    {
      "id": "C",
      "text": "Escolher UDP e presumir que a ordem de envio será mantida se a reprodução seguir a ordem de recebimento.",
      "explanation": "O UDP não garante que os datagramas chegarão na ordem de envio."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "RFC 768 — User Datagram Protocol",
    "url": "https://www.rfc-editor.org/rfc/rfc768"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "transport",
  "objectiveId": "transport",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

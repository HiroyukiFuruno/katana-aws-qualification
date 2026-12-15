## fund-network-104
- locale: pt
- revision: 3
- correct: A
- asset SHA: 5a5e8a9edb0f56c289c9b6fe3fd49dce8ec43668ed8f6c4491831cff1d8039fd
- question SHA: 4598fcc521b4ebe77cd1953cc0f2bba17ccf0b45f87e279db2ad929cb1ed2286
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html|https://www.rfc-editor.org/rfc/rfc9846.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html=>https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9846.html=>https://www.rfc-editor.org/rfc/rfc9846.html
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "A conexão TLS foi estabelecida, e o lado que retornou a resposta HTTP indicou que o recurso solicitado não foi encontrado.",
      "explanation": "Correto. 404 é uma resposta HTTP, não uma falha de TLS."
    },
    {
      "id": "B",
      "text": "A validação do certificado TLS falhou porque houve um 404",
      "explanation": "Receber um HTTP 404 normalmente significa que a etapa TLS foi concluída."
    },
    {
      "id": "C",
      "text": "Alterar somente o DNS sempre resolverá o 404",
      "explanation": "O roteamento HTTP ou os recursos da aplicação após o sucesso do DNS podem ser a causa."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-104",
  "objectiveId": "http-tls",
  "prompt": "Um desenvolvedor que verifica uma conexão no navegador recebeu um HTTP 404 após a conclusão do handshake TLS. Selecione uma conclusão que pode ser tirada desse resultado.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "http-tls",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guia do usuário do AWS Certificate Manager",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "title": "TLS e HTTP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

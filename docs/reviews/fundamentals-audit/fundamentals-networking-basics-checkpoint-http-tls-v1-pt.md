## fundamentals.networking-basics.checkpoint.http-tls.v1
- locale: pt
- revision: 2
- correct: A
- asset SHA: 5a5e8a9edb0f56c289c9b6fe3fd49dce8ec43668ed8f6c4491831cff1d8039fd
- question SHA: 302ad48a513a79d65afcfe82c77bdd6e88aa0e9ec6c335bc43386fc8b6d9dcff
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.http-tls.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "O TLS lida com o canal de comunicação, enquanto o HTTP lida com a semântica da aplicação",
  "prompt": "O usuário abre /products/42 em um site de produtos. A conexão TLS é estabelecida e o servidor web retorna HTTP 404. Onde o operador deve procurar primeiro?",
  "choices": [
    {
      "id": "A",
      "text": "O roteamento correspondente a /products/42 e se a página do produto solicitado existe.",
      "explanation": "HTTP 404 é o resultado de uma resposta do servidor a uma solicitação HTTP. Verifique o mapeamento do caminho solicitado e a página do produto."
    },
    {
      "id": "B",
      "text": "A validade e a autoridade emissora do certificado TLS.",
      "explanation": "O TLS foi estabelecido, portanto esse não é o primeiro item a verificar para este HTTP 404."
    },
    {
      "id": "C",
      "text": "Se o navegador não conseguiu resolver o nome pelo DNS.",
      "explanation": "O servidor que retorna a resposta HTTP foi alcançado. A falha de resolução não é a primeira hipótese."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Guia do usuário do AWS Certificate Manager",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "http-tls",
  "objectiveId": "http-tls",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

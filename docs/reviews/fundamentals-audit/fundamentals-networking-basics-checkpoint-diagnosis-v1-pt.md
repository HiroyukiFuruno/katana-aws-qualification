## fundamentals.networking-basics.checkpoint.diagnosis.v1
- locale: pt
- revision: 2
- correct: A
- asset SHA: 5a5e8a9edb0f56c289c9b6fe3fd49dce8ec43668ed8f6c4491831cff1d8039fd
- question SHA: 8fdc0d80839530edcfb54f4020932acd7963d78293894c1d0b3dfce95b6e1de4
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9525.html=>https://www.rfc-editor.org/rfc/rfc9525.html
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
  "id": "fundamentals.networking-basics.checkpoint.diagnosis.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "Escolha a próxima etapa com base nas evidências, não em alterações",
  "prompt": "Ao abrir orders.example, o navegador informa que o nome do certificado TLS apresentado pelo servidor não corresponde ao destino. Nenhuma resposta HTTP foi obtida. Quais informações devem ser comparadas?",
  "choices": [
    {
      "id": "A",
      "text": "orders.example solicitado pelo navegador e os Nomes Alternativos da Entidade (SAN) do certificado apresentado.",
      "explanation": "Verifique se o certificado efetivamente apresentado cobre o nome do host de destino."
    },
    {
      "id": "B",
      "text": "Somente o período de validade do certificado e o horário do navegador.",
      "explanation": "Verificar o período de validade não mostra se o certificado contém o nome do host de destino."
    },
    {
      "id": "C",
      "text": "O corpo da resposta HTTP 404 e a lista de páginas do servidor web.",
      "explanation": "A conexão foi interrompida durante o TLS, portanto nenhum corpo de resposta HTTP foi recebido."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS Certificate Manager User Guide",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "diagnosis",
  "objectiveId": "diagnosis",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

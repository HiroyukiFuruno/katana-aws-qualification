## fundamentals.networking-basics.checkpoint.ip-port.v1
- locale: pt
- revision: 2
- correct: A
- asset SHA: 5a5e8a9edb0f56c289c9b6fe3fd49dce8ec43668ed8f6c4491831cff1d8039fd
- question SHA: 93e4d6ffbcd67171c166c34fb7dee3693bc504897fbd93bf5854d76a19e3d7c6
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.ip-port.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "O IP é o destino; a porta é a entrada do serviço",
  "prompt": "Um operador se conecta do mesmo dispositivo a uma instância do EC2. O SSH funciona, mas a conexão HTTPS à porta TCP 443 sofre timeout e não chega ao processamento TLS. Qual combinação deve ser verificada primeiro?",
  "choices": [
    {
      "id": "A",
      "text": "A permissão de entrada da porta TCP 443 e se o servidor web está escutando nessa porta.",
      "explanation": "SSH e HTTPS usam portas diferentes. O sucesso do SSH não confirma a permissão para TCP 443 nem que o servidor web esteja escutando nessa porta."
    },
    {
      "id": "B",
      "text": "A validade e a autoridade emissora do certificado HTTPS.",
      "explanation": "A conexão TCP ainda não foi estabelecida, portanto não chegou ao processamento TLS em que o certificado é apresentado."
    },
    {
      "id": "C",
      "text": "O código de resposta HTTP e o destino do redirecionamento.",
      "explanation": "A conexão TCP falha antes que uma resposta HTTP possa ser recebida."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Regras de grupos de segurança do Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "ip-port",
  "objectiveId": "ip-port",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

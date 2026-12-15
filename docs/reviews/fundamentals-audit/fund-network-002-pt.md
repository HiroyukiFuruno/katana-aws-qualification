## fund-network-002
- locale: pt
- revision: 3
- correct: A
- asset SHA: 5a5e8a9edb0f56c289c9b6fe3fd49dce8ec43668ed8f6c4491831cff1d8039fd
- question SHA: 4720e0c67897df9769534668c88cd44958299db33c7451f77589a2b488d0a99d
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "A permissão para a porta 443 e o serviço aguardando conexões nessa porta",
      "explanation": "Correto. A acessibilidade do IP e a permissão e o serviço aguardando conexões em uma porta específica devem ser verificados separadamente."
    },
    {
      "id": "B",
      "text": "Somente o nome do bucket do S3",
      "explanation": "O nome do bucket não indica que o serviço de destino está aguardando conexões em uma porta."
    },
    {
      "id": "C",
      "text": "Somente a rotação da chave do KMS",
      "explanation": "O gerenciamento de chaves do KMS não verifica este ponto de entrada de serviço TCP."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-002",
  "objectiveId": "ip-port",
  "prompt": "Um administrador de operações está investigando por que o SSH fornecido pela mesma instância do EC2 está acessível, mas o HTTPS na porta 443 não está. Depois de confirmar que o endereço está acessível, escolha o próximo item a investigar.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Regras de grupo de segurança do Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Verificar o ponto de entrada do serviço",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

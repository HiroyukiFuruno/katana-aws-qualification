## fund-network-001
- locale: pt
- revision: 3
- correct: A
- asset SHA: 5a5e8a9edb0f56c289c9b6fe3fd49dce8ec43668ed8f6c4491831cff1d8039fd
- question SHA: 85bf9d5fea2295875dc776272c412caeaf58475371000b676a4bdbb42a56ce77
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
      "text": "O ponto de entrada do serviço de destino no mesmo endereço IP",
      "explanation": "Correto. A porta e o protocolo distinguem o ponto de entrada do serviço."
    },
    {
      "id": "B",
      "text": "O destino na rede ao qual o pacote chega",
      "explanation": "O endereço IP é usado para identificar o destino."
    },
    {
      "id": "C",
      "text": "O período de validade do certificado TLS",
      "explanation": "A validade do certificado é objeto da verificação do TLS."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-001",
  "objectiveId": "ip-port",
  "prompt": "Um profissional de operações está verificando SSH e HTTPS no mesmo endereço IP em uma única instância do EC2. Como o endereço IP sozinho não permite diferenciá-los, selecione um item que possa ser distinguido pelo número da porta.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Regras de grupos de segurança do Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Endereços IP e portas",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

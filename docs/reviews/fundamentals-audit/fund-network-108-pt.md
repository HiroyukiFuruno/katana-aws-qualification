## fund-network-108
- locale: pt
- revision: 2
- correct: B,D
- asset SHA: 5a5e8a9edb0f56c289c9b6fe3fd49dce8ec43668ed8f6c4491831cff1d8039fd
- question SHA: 5bb3408000acbba7cffaae8371f9cc1ade4883ece00dfb11c6cd2e1ff44c9591
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: VPC公式本文でSGがprotocol・port range・source/destinationを制御すること、Route 53公式本文でTCP接続とHTTP/HTTPS要求を区別することを確認。TCP拒否をHTTP障害と断定しない推論を分離。
- support: VPC公式本文でSGがprotocol・port range・source/destinationを制御すること、Route 53公式本文でTCP接続とHTTP/HTTPS要求を区別することを確認。TCP拒否をHTTP障害と断定しない推論を分離。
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
      "text": "Verificar se a porta de destino está escutando e se a porta está permitida",
      "explanation": "A recusa indica que é necessário verificar se o serviço está escutando ou as condições de alcance."
    },
    {
      "id": "B",
      "text": "Decidir que reimplantar o aplicativo HTTP certamente resolverá o problema",
      "explanation": "Correto. As evidências apenas da etapa TCP não permitem concluir que o aplicativo HTTP é a causa."
    },
    {
      "id": "C",
      "text": "Registrar o IP, a porta e a origem da conexão",
      "explanation": "Isso é necessário para observar novamente as mesmas condições."
    },
    {
      "id": "D",
      "text": "Expor todas as portas a todas as origens sem verificar o escopo necessário",
      "explanation": "Correto. Abandonar o privilégio mínimo não identifica a causa."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-network-108",
  "objectiveId": "diagnosis",
  "prompt": "A equipe de operações confirmou que o nome da API de pedidos é resolvido para o IP esperado, mas a conexão TCP com a porta 443 é recusada. Não há resposta HTTP. Selecione duas abordagens de investigação incorretas para a próxima etapa.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Regras de grupos de segurança do Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Investigação de uma rejeição de TCP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```

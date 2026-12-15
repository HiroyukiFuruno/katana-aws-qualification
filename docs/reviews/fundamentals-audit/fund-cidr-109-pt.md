## fund-cidr-109
- locale: pt
- revision: 2
- correct: B,D
- asset SHA: 054cff198a13bcc6d41fdc17f2741ea4be99907c488e5def80417c887880f195
- question SHA: 7d4396eb39f6a55c0307575f206c891e614a8cccbc139b27342a18542240d883
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CIDR/subnet sizing、VPC subnet basics、route table、security groupの直接事実と設問適用推論を区別した。 AWS補助資料本文でsubnet sizing/IGW/security groupの直接事実を確認し、CIDR設計・route適用のシナリオ推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。CIDR、subnet、route table、security groupの意味境界を保持。
- condition-change: 条件変更: CIDR/zone/routeを変えてもaddress range、subnet boundary、route target、stateful SGを分離して確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "Verificar a rota do IGW na tabela de rotas relacionada",
      "explanation": "Isso verifica as condições de acessibilidade."
    },
    {
      "id": "B",
      "text": "Não verificar a tabela de rotas porque o nome da sub-rede é public",
      "explanation": "Correto. O nome não é uma evidência."
    },
    {
      "id": "C",
      "text": "Verificar a permissão para a porta 443 e o listener do serviço",
      "explanation": "Essas são condições necessárias além do roteamento."
    },
    {
      "id": "D",
      "text": "Analisar apenas o CIDR e não verificar a porta nem o listener",
      "explanation": "Correto. O CIDR sozinho não atende às condições de conexão."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cidr-109",
  "objectiveId": "public",
  "prompt": "Um administrador de operações está investigando por que um usuário da Internet não consegue se conectar via HTTPS a uma aplicação Web em um EC2 com um endereço IPv4 público. Selecione duas abordagens de investigação incorretas.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Regras de grupo de segurança do Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Investigação da impossibilidade de acesso público",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

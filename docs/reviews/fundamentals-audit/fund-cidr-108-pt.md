## fund-cidr-108
- locale: pt
- revision: 2
- correct: A,B
- asset SHA: 054cff198a13bcc6d41fdc17f2741ea4be99907c488e5def80417c887880f195
- question SHA: 52cae8b4c205488ee7582e2399a9e63c8315eda1b4aa34f9fcfe3ff83ccd2824
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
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
      "text": "A tabela de rotas da sub-rede tem uma rota de saída para o IGW",
      "explanation": "Correto. O IGW é o destino da rota."
    },
    {
      "id": "B",
      "text": "O EC2 tem um endereço IPv4 público ou um Elastic IP",
      "explanation": "Correto. Isso é necessário para a acessibilidade via IPv4 pelo IGW."
    },
    {
      "id": "C",
      "text": "O nome da sub-rede é public",
      "explanation": "O nome não determina a acessibilidade."
    },
    {
      "id": "D",
      "text": "O CIDR é 10.0.0.0/24",
      "explanation": "Somente os números do CIDR não determinam a exposição pública."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cidr-108",
  "objectiveId": "public",
  "prompt": "Um administrador da Web aceita conexões HTTPS diretas via IPv4 de usuários na Internet para o EC2. A escuta da aplicação e as permissões de comunicação já estão configuradas. Selecione duas condições necessárias de endereço e roteamento.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "correct",
  "source": {
    "label": "Tabelas de rotas de sub-redes",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "Condições de acesso público",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

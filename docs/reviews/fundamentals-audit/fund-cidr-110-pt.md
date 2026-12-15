## fund-cidr-110
- locale: pt
- revision: 2
- correct: B,C
- asset SHA: 054cff198a13bcc6d41fdc17f2741ea4be99907c488e5def80417c887880f195
- question SHA: 569b81cbc90bd23dcc58d113f0ad96099b791d3136d9adddcd678155e0b1ef4b
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html|https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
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
      "text": "Colocar somente os pontos de entrada necessários em rotas públicas e projetar separadamente os requisitos de saída das outras camadas",
      "explanation": "É adequado limitar os pontos de entrada públicos e considerar separadamente a comunicação de saída das camadas internas."
    },
    {
      "id": "B",
      "text": "Se houver uma rota para o IGW, o grupo de segurança será desnecessário",
      "explanation": "Roteamento e permissões de comunicação são condições distintas."
    },
    {
      "id": "C",
      "text": "Somente o nome private pode impedir o acesso externo",
      "explanation": "É necessário verificar rotas, endereços e permissões."
    },
    {
      "id": "D",
      "text": "Disponibilizar rotas públicas para a camada Web e permitir somente a comunicação interna necessária para a camada de banco de dados.",
      "explanation": "Isso limita as conexões diretas dos usuários à camada Web e evita expor a camada de banco de dados."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cidr-110",
  "objectiveId": "public",
  "prompt": "Um arquiteto está implantando três camadas — uma camada Web pública, uma camada de aplicações internas e uma camada de banco de dados — em uma VPC. Somente a camada Web deve aceitar conexões diretas da Internet. Selecione dois julgamentos incorretos sobre esse requisito.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Tabelas de rotas de sub-redes",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "Escopo de exposição por camada",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

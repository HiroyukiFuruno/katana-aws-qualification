## fund-cidr-104
- locale: pt
- revision: 3
- correct: A,B
- asset SHA: 054cff198a13bcc6d41fdc17f2741ea4be99907c488e5def80417c887880f195
- question SHA: 97ff2e9ddd6beff07a5bb96b19850dae9a0f2eb83d90dfbc61358e74ee5fd476
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html|https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html=>https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html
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
      "text": "Estar completamente contido no CIDR da VPC",
      "explanation": "Correto."
    },
    {
      "id": "B",
      "text": "Não se sobrepor às sub-redes existentes",
      "explanation": "Correto."
    },
    {
      "id": "C",
      "text": "Ter um nome de sub-rede diferente dos nomes existentes",
      "explanation": "Um nome não elimina a sobreposição de CIDR."
    },
    {
      "id": "D",
      "text": "Ter uma tabela de rotas separada",
      "explanation": "Uma tabela de rotas não determina se um CIDR é válido."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cidr-104",
  "objectiveId": "planning",
  "prompt": "Um administrador de rede está atribuindo outra sub-rede a uma VPC, mantendo as sub-redes existentes. Selecione duas condições que o CIDR IPv4 candidato precisa atender.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "planning",
  "selectionPolarity": "correct",
  "source": {
    "label": "Fundamentos de sub-redes da VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "Ordem do planejamento",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

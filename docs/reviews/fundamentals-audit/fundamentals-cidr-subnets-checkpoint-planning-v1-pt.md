## fundamentals.cidr-subnets.checkpoint.planning.v1
- locale: pt
- revision: 2
- correct: A
- asset SHA: 054cff198a13bcc6d41fdc17f2741ea4be99907c488e5def80417c887880f195
- question SHA: 980490456f2bda2a7467c42c0a964944595ad48470150c096ce6f9c9aac6eefe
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。CIDR、subnet、route table、security groupの意味境界を保持。
- condition-change: 条件変更: CIDR/zone/routeを変えてもaddress range、subnet boundary、route target、stateful SGを分離して確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.planning.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "Mantenha as sub-redes dentro da VPC e evite sobreposições",
  "prompt": "Divida a VPC 10.0.0.0/24 em 10.0.0.0/25 e 10.0.0.128/25. Selecione uma verificação correta.",
  "choices": [
    {
      "id": "A",
      "text": "Verifique se ambas estão dentro da VPC e não se sobrepõem",
      "explanation": "Correto."
    },
    {
      "id": "B",
      "text": "A sobreposição é resolvida pela prioridade da tabela de rotas",
      "explanation": "A sobreposição de CIDRs de sub-redes não é permitida."
    },
    {
      "id": "C",
      "text": "Determine a inclusão apenas pelo nome",
      "explanation": "Verifique usando os intervalos numéricos."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Noções básicas de sub-redes da VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "planning",
  "objectiveId": "planning",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

## fundamentals.cidr-subnets.checkpoint.planning.v1
- locale: es
- revision: 2
- correct: A
- asset SHA: 4907022a30a6ef1df84f5377fc41e10487b73a7dcc7367b7dcba48aafe3b70c6
- question SHA: 43006fa1f1f6447259ab2368bbe884d7e81c7fd41f94062a1aff17aa9997f536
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.planning.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "Mantenga las subredes dentro de la VPC y evite las superposiciones",
  "prompt": "Divida la VPC 10.0.0.0/24 en 10.0.0.0/25 y 10.0.0.128/25. Seleccione una comprobación correcta.",
  "choices": [
    {
      "id": "A",
      "text": "Compruebe que ambas están dentro de la VPC y no se superponen",
      "explanation": "Correcto."
    },
    {
      "id": "B",
      "text": "La superposición se resuelve mediante la prioridad de la tabla de rutas",
      "explanation": "No se permite la superposición de CIDR de subredes."
    },
    {
      "id": "C",
      "text": "Determine la inclusión solo por el nombre",
      "explanation": "Compruébelo mediante los rangos numéricos."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Conceptos básicos de las subredes de VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "planning",
  "objectiveId": "planning",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

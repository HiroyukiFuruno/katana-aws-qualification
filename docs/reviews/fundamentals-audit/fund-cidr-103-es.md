## fund-cidr-103
- locale: es
- revision: 3
- correct: A,D
- asset SHA: 4907022a30a6ef1df84f5377fc41e10487b73a7dcc7367b7dcba48aafe3b70c6
- question SHA: fb8adb8b150beeecb087493165e3ef97bdaf04dbdbc8a51a41faaae466c5386b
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "10.0.0.64/26",
      "explanation": "Como está incluido en 10.0.0.0/25, se superpone con la subred existente."
    },
    {
      "id": "B",
      "text": "10.0.0.128/26",
      "explanation": "Está fuera del /25 existente y dentro de la VPC."
    },
    {
      "id": "C",
      "text": "10.0.0.192/26",
      "explanation": "Está fuera del /25 existente y dentro de la VPC."
    },
    {
      "id": "D",
      "text": "10.0.1.0/26",
      "explanation": "No está dentro del 10.0.0.0/24 de la VPC, por lo que no se puede asignar a esta VPC."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cidr-103",
  "objectiveId": "planning",
  "prompt": "Un diseñador añade una nueva subred /26 al CIDR IPv4 10.0.0.0/24 de la VPC. 10.0.0.0/25 ya está en uso. Seleccione dos candidatos incorrectos para la adición.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "planning",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Fundamentos de las subredes de VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "Subredes adicionales",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

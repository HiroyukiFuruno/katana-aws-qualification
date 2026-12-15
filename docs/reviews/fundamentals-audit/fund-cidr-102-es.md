## fund-cidr-102
- locale: es
- revision: 2
- correct: B
- asset SHA: 4907022a30a6ef1df84f5377fc41e10487b73a7dcc7367b7dcba48aafe3b70c6
- question SHA: 5d24ce3fc4bf93591877cd30b2adc96a770d8f15357ba31d3e9980c089fc5cad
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
      "text": "Verificar que el CIDR candidato esté dentro del CIDR de la VPC",
      "explanation": "Una subred debe estar contenida dentro de la VPC."
    },
    {
      "id": "B",
      "text": "Se puede usar el mismo CIDR si las AZ son diferentes",
      "explanation": "Correcto. Los CIDR de las subredes de una misma VPC no pueden superponerse, independientemente de la AZ."
    },
    {
      "id": "C",
      "text": "Comparar las direcciones inicial y final para comprobar si hay superposición",
      "explanation": "Compruébelo mediante los rangos numéricos."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-102",
  "objectiveId": "planning",
  "prompt": "Un administrador de red crea subredes en dos zonas de disponibilidad de la misma VPC. Al asignar un CIDR IPv4 a cada subred, seleccione una afirmación incorrecta.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "planning",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Fundamentos de las subredes de VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "Sin superposición",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

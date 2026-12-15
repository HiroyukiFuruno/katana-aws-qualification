## fund-cidr-107
- locale: es
- revision: 2
- correct: A
- asset SHA: 4907022a30a6ef1df84f5377fc41e10487b73a7dcc7367b7dcba48aafe3b70c6
- question SHA: 69b3279db1e6eb4f5267d794f4f6974fa5578d06027676ea6ae8d3b7c71fa9f3
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CIDR/subnet sizing、VPC subnet basics、route table、security groupの直接事実と設問適用推論を区別した。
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
      "text": "Asignar una IP reservada como dirección de EC2 cuando no haya suficientes direcciones",
      "explanation": "Correcto. Por lo general, las IP reservadas no se pueden asignar a los recursos."
    },
    {
      "id": "B",
      "text": "Estimar el CIDR necesario incluyendo la cantidad de IP reservadas",
      "explanation": "Esto permite determinar correctamente la cantidad de direcciones disponibles."
    },
    {
      "id": "C",
      "text": "La cantidad de direcciones reservadas afecta a la planificación de la capacidad del CIDR",
      "explanation": "Reducen la cantidad de direcciones disponibles."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cidr-107",
  "objectiveId": "reserved",
  "prompt": "En una VPC activa, un ingeniero de operaciones está investigando una escasez de direcciones IPv4. En relación con las direcciones reservadas por AWS en una subred, seleccione una acción incorrecta.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Bloques CIDR de subred",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Gestión de las reservas",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

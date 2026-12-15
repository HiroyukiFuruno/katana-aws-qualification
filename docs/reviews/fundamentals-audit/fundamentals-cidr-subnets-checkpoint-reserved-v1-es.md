## fundamentals.cidr-subnets.checkpoint.reserved.v1
- locale: es
- revision: 2
- correct: A
- asset SHA: 4907022a30a6ef1df84f5377fc41e10487b73a7dcc7367b7dcba48aafe3b70c6
- question SHA: d61a40445e6d86cc1c42c6497e51a6283a9c42b78c6c8c5bed53de31abf4f070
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。CIDR、subnet、route table、security groupの意味境界を保持。
- condition-change: 条件変更: CIDR/zone/routeを変えてもaddress range、subnet boundary、route target、stateful SGを分離して確認する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.reserved.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "Determine la capacidad después de restar las direcciones IP reservadas por AWS",
  "prompt": "Utilice una subred IPv4 /28 de AWS. Seleccione una estimación correcta del número de direcciones disponibles.",
  "choices": [
    {
      "id": "A",
      "text": "Reste las 5 direcciones reservadas de las 16",
      "explanation": "Correcto."
    },
    {
      "id": "B",
      "text": "Asigne las 16 direcciones a EC2",
      "explanation": "Deben excluirse las direcciones IP reservadas."
    },
    {
      "id": "C",
      "text": "El número de direcciones reservadas se determina por el número de tablas de rutas",
      "explanation": "Las reservas son una regla de las subredes IPv4."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Bloques CIDR de subred",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "reserved",
  "objectiveId": "reserved",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

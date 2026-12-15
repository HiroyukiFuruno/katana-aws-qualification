## fund-cidr-105
- locale: es
- revision: 2
- correct: B
- asset SHA: 4907022a30a6ef1df84f5377fc41e10487b73a7dcc7367b7dcba48aafe3b70c6
- question SHA: 56d878488a0cb3288c66d19b33df5f4244f68c2ee444936df9c05ab5bfec965f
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
      "text": "64",
      "explanation": "Se reservan 5 direcciones."
    },
    {
      "id": "B",
      "text": "59",
      "explanation": "Correcto. Reste las 5 direcciones reservadas de 64."
    },
    {
      "id": "C",
      "text": "60",
      "explanation": "Es incorrecto porque se reservan las 4 primeras direcciones y la última dirección."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-105",
  "objectiveId": "reserved",
  "prompt": "Un ingeniero de diseño utiliza una subred IPv4 /26 normal con un rango de direcciones asignado por AWS. Sin contar las direcciones reservadas por AWS, ¿cuántas direcciones IPv4 se pueden asignar a los recursos? Seleccione un número correcto.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "correct",
  "source": {
    "label": "Bloques CIDR de subred",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Direcciones IP reservadas",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

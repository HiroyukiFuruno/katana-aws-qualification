## fund-cidr-001
- locale: es
- revision: 3
- correct: A
- asset SHA: 4907022a30a6ef1df84f5377fc41e10487b73a7dcc7367b7dcba48aafe3b70c6
- question SHA: 03c5cddd0ce50258892659b85bec53b81a194c85b5fa0d75c8e68d1247e9eeff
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
      "text": "/26 es un rango más estrecho que /24",
      "explanation": "Correcto. /26 tiene 6 bits de host y contiene 64 direcciones."
    },
    {
      "id": "B",
      "text": "/26 es un rango más amplio que /24",
      "explanation": "Cuanto mayor sea la longitud del prefijo, más estrecho será el rango de direcciones."
    },
    {
      "id": "C",
      "text": "El prefijo representa un número de puerto.",
      "explanation": "En CIDR, el número que aparece después de la barra indica el número de bits de la parte de red."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cidr-001",
  "objectiveId": "cidr",
  "prompt": "Un administrador de red está comparando los bloques CIDR de IPv4 10.0.0.0/24 y 10.0.0.0/26, que tienen la misma dirección inicial. Seleccione una afirmación correcta sobre la relación entre los dos rangos de direcciones.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "correct",
  "source": {
    "label": "Bloques CIDR de subred",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Prefijo y rango",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

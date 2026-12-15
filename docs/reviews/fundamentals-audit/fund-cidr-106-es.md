## fund-cidr-106
- locale: es
- revision: 2
- correct: A,C
- asset SHA: 4907022a30a6ef1df84f5377fc41e10487b73a7dcc7367b7dcba48aafe3b70c6
- question SHA: 9897d4950418d921876d2df1f609d708610fecd974192dc94e0042fe4ab215b2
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
      "text": "Sumar las IP reservadas por AWS a la cantidad necesaria y elegir el CIDR",
      "explanation": "Correcto. La decisión debe basarse en la cantidad de direcciones disponibles."
    },
    {
      "id": "B",
      "text": "Como /27 tiene 32 direcciones, se pueden utilizar 50 si se ignoran las direcciones reservadas",
      "explanation": "Incluso el total de direcciones es insuficiente."
    },
    {
      "id": "C",
      "text": "Comprobar las 59 direcciones disponibles en /26 y el margen restante",
      "explanation": "Correcto."
    },
    {
      "id": "D",
      "text": "Excluir las IP reservadas del diseño porque solo se necesitan durante la comunicación",
      "explanation": "No se pueden asignar, por lo que deben incluirse en la planificación."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-cidr-106",
  "objectiveId": "reserved",
  "prompt": "Un ingeniero de plataformas planea utilizar hasta 50 direcciones IPv4 en una subred. La cantidad de crecimiento futuro no está determinada. Seleccione dos acciones que se deben realizar antes de decidir el tamaño de la nueva subred.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "correct",
  "source": {
    "label": "Bloques CIDR de subred",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Estimación de capacidad",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

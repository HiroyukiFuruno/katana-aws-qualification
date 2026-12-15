## fundamentals.cidr-subnets.checkpoint.public.v1
- locale: es
- revision: 2
- correct: A
- asset SHA: 4907022a30a6ef1df84f5377fc41e10487b73a7dcc7367b7dcba48aafe3b70c6
- question SHA: 5649ef385225fb93ea7e9d2cc9ce0c4d2f8a43744172b00cf7056151f0b22c43
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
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
  "id": "fundamentals.cidr-subnets.checkpoint.public.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "Comprobar las condiciones para la conectividad externa",
  "prompt": "La instancia de EC2 tiene una dirección IPv4 pública, pero no hay ninguna ruta a un IGW en la tabla de rutas de la subred. Elija una conclusión correcta.",
  "choices": [
    {
      "id": "A",
      "text": "Una dirección IPv4 pública por sí sola no cumple las condiciones para la conectividad con Internet.",
      "explanation": "Correcto. También se necesita una ruta a un IGW."
    },
    {
      "id": "B",
      "text": "Se puede crear una ruta usando únicamente una NACL.",
      "explanation": "Una NACL evalúa los permisos; no crea rutas."
    },
    {
      "id": "C",
      "text": "Cambiar el CIDR elimina la necesidad de un IGW.",
      "explanation": "La conectividad externa requiere una ruta de gateway adecuada."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Tablas de rutas de subredes",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "public",
  "objectiveId": "public",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

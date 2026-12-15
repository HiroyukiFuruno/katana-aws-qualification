## fund-cidr-108
- locale: es
- revision: 2
- correct: A,B
- asset SHA: 4907022a30a6ef1df84f5377fc41e10487b73a7dcc7367b7dcba48aafe3b70c6
- question SHA: 36f91c97c2c148aebc34a462fc07d6e7b925b1732ad882eb7433e58a00117c88
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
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
      "text": "La tabla de rutas de la subred tiene una ruta saliente al IGW",
      "explanation": "Correcto. El IGW es el destino de la ruta."
    },
    {
      "id": "B",
      "text": "EC2 tiene una dirección IPv4 pública o una Elastic IP",
      "explanation": "Correcto. Esto es necesario para la accesibilidad IPv4 a través del IGW."
    },
    {
      "id": "C",
      "text": "El nombre de la subred es public",
      "explanation": "El nombre no determina la accesibilidad."
    },
    {
      "id": "D",
      "text": "El CIDR es 10.0.0.0/24",
      "explanation": "Los números del CIDR por sí solos no determinan la exposición pública."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cidr-108",
  "objectiveId": "public",
  "prompt": "Un administrador web acepta conexiones HTTPS directas mediante IPv4 desde usuarios de Internet hacia EC2. La escucha de la aplicación y los permisos de comunicación ya están configurados. Seleccione dos condiciones necesarias de direccionamiento y enrutamiento.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "correct",
  "source": {
    "label": "Tablas de rutas de subredes",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "Condiciones de acceso público",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

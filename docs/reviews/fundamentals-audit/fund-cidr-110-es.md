## fund-cidr-110
- locale: es
- revision: 2
- correct: B,C
- asset SHA: 4907022a30a6ef1df84f5377fc41e10487b73a7dcc7367b7dcba48aafe3b70c6
- question SHA: 23361fc03179383c83049986329f9788ea06b4696c831094327de9376af8dfcf
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html|https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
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
      "text": "Colocar únicamente los puntos de entrada necesarios en rutas públicas y diseñar por separado los requisitos de salida de las demás capas",
      "explanation": "Es adecuado limitar los puntos de entrada públicos y considerar por separado la comunicación de salida de las capas internas."
    },
    {
      "id": "B",
      "text": "Si existe una ruta al IGW, no se necesita un grupo de seguridad",
      "explanation": "El enrutamiento y los permisos de comunicación son condiciones independientes."
    },
    {
      "id": "C",
      "text": "El nombre private por sí solo puede impedir el acceso externo",
      "explanation": "Es necesario comprobar las rutas, las direcciones y los permisos."
    },
    {
      "id": "D",
      "text": "Proporcionar rutas públicas para la capa web y permitir únicamente la comunicación interna necesaria para la capa de base de datos.",
      "explanation": "Esto limita las conexiones directas de los usuarios a la capa web y evita exponer la capa de base de datos."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cidr-110",
  "objectiveId": "public",
  "prompt": "Un arquitecto coloca tres capas —una capa web pública, una capa de aplicaciones internas y una capa de base de datos— en una VPC. Solo la capa web debe aceptar conexiones directas desde Internet. Seleccione dos afirmaciones incorrectas sobre este requisito.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Tablas de rutas de subredes",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "Ámbito de exposición por capa",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

## fund-cidr-109
- locale: es
- revision: 2
- correct: B,D
- asset SHA: 4907022a30a6ef1df84f5377fc41e10487b73a7dcc7367b7dcba48aafe3b70c6
- question SHA: 3b8b0803d6db2ddbc8a398c41544f4b961b81fd73abd35bf062c96efcd7c78fe
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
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
      "text": "Comprobar la ruta al IGW en la tabla de rutas correspondiente",
      "explanation": "Esto comprueba las condiciones de accesibilidad."
    },
    {
      "id": "B",
      "text": "No comprobar la tabla de rutas porque el nombre de la subred es public",
      "explanation": "Correcto. El nombre no es una justificación."
    },
    {
      "id": "C",
      "text": "Comprobar el permiso para el puerto 443 y el listener del servicio",
      "explanation": "Estas son condiciones necesarias además del enrutamiento."
    },
    {
      "id": "D",
      "text": "Mirar solo el CIDR y no comprobar el puerto ni el listener",
      "explanation": "Correcto. El CIDR por sí solo no cumple las condiciones de conexión."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cidr-109",
  "objectiveId": "public",
  "prompt": "Un administrador de operaciones investiga por qué un usuario de Internet no puede conectarse mediante HTTPS a una aplicación web en EC2 con una dirección IPv4 pública. Seleccione dos enfoques de investigación incorrectos.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Reglas de grupos de seguridad de Amazon VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Investigación de la imposibilidad de acceso público",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

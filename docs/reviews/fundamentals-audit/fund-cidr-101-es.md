## fund-cidr-101
- locale: es
- revision: 3
- correct: C
- asset SHA: 4907022a30a6ef1df84f5377fc41e10487b73a7dcc7367b7dcba48aafe3b70c6
- question SHA: d53ad639996851192d14874aed83631b80218c1e45a1a4592bb0e2e7c66b231e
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
      "text": "/24 representa 256 direcciones IPv4",
      "explanation": "Es 2 elevado a 8."
    },
    {
      "id": "B",
      "text": "/26 representa 64 direcciones IPv4",
      "explanation": "Es 2 elevado a 6."
    },
    {
      "id": "C",
      "text": "Dos bloques /26 consecutivos tienen el mismo rango que /24",
      "explanation": "Dos bloques /26 adyacentes contienen 128 direcciones en total. Este rango corresponde a /25 y no constituye todo el rango /24 de 256 direcciones."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cidr-101",
  "objectiveId": "cidr",
  "prompt": "Un diseñador ha asignado 10.0.0.0/26 y 10.0.0.64/26 dentro de 10.0.0.0/24. Al determinar si el resto puede utilizarse para otra subred, seleccione una afirmación incorrecta sobre IPv4 CIDR.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Bloques CIDR de subred",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Cálculo del rango",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

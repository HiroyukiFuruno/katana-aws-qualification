## fundamentals.cidr-subnets.checkpoint.cidr.v1
- locale: pt
- revision: 2
- correct: A
- asset SHA: 054cff198a13bcc6d41fdc17f2741ea4be99907c488e5def80417c887880f195
- question SHA: 4204a48a6cdcbfd2ccb65ba64ef862a3f3e3d1db9e428191d22a97b8ec21a272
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.cidr.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "O comprimento do prefixo determina o intervalo de endereços",
  "prompt": "Divida 10.0.0.0/24 em /26. Selecione uma afirmação correta.",
  "choices": [
    {
      "id": "A",
      "text": "Cada /26 tem 64 endereços e pode ser colocado de forma contígua",
      "explanation": "Correto."
    },
    {
      "id": "B",
      "text": "Cada /26 tem 256 endereços e se sobrepõe",
      "explanation": "/26 tem 64 endereços."
    },
    {
      "id": "C",
      "text": "Alterar o comprimento do prefixo não altera o intervalo de endereços.",
      "explanation": "Ele determina o comprimento da parte do host."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Blocos CIDR de sub-rede",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "cidr",
  "objectiveId": "cidr",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

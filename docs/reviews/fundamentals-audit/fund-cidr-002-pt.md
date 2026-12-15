## fund-cidr-002
- locale: pt
- revision: 3
- correct: B
- asset SHA: 054cff198a13bcc6d41fdc17f2741ea4be99907c488e5def80417c887880f195
- question SHA: 7efc26d31196235b5d1bf21de01e0ef909992e2112eb22a6643b0b5e7e497050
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "/25",
      "explanation": "/25 divide o intervalo em duas partes iguais."
    },
    {
      "id": "B",
      "text": "/26",
      "explanation": "Correto. Ele divide o intervalo em quatro partes iguais de 64 endereços cada."
    },
    {
      "id": "C",
      "text": "/24",
      "explanation": "Ele não divide o intervalo."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-002",
  "objectiveId": "cidr",
  "prompt": "Um projetista quer dividir totalmente o 10.0.0.0/24 atribuído a uma VPC em quatro sub-redes não sobrepostas e de mesmo tamanho. Selecione um comprimento de prefixo correto para cada sub-rede.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "correct",
  "source": {
    "label": "Blocos CIDR de sub-rede",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Quatro partes iguais",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

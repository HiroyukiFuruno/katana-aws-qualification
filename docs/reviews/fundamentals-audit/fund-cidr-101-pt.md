## fund-cidr-101
- locale: pt
- revision: 3
- correct: C
- asset SHA: 054cff198a13bcc6d41fdc17f2741ea4be99907c488e5def80417c887880f195
- question SHA: 9d0d2babce1bf06b7bad394367db3170352e47bddbc541e5a0b2d38799147e1b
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
      "text": "/24 representa 256 endereços IPv4",
      "explanation": "É 2 elevado à 8ª potência."
    },
    {
      "id": "B",
      "text": "/26 representa 64 endereços IPv4",
      "explanation": "É 2 elevado à 6ª potência."
    },
    {
      "id": "C",
      "text": "Dois blocos /26 consecutivos têm o mesmo intervalo que /24",
      "explanation": "Dois blocos /26 adjacentes contêm 128 endereços no total. Esse intervalo corresponde a /25 e não constitui todo o intervalo /24 de 256 endereços."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cidr-101",
  "objectiveId": "cidr",
  "prompt": "Um projetista atribuiu 10.0.0.0/26 e 10.0.0.64/26 dentro de 10.0.0.0/24. Ao determinar se o restante pode ser usado para outra sub-rede, selecione uma afirmação incorreta sobre IPv4 CIDR.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Blocos CIDR de sub-rede",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Cálculo do intervalo",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

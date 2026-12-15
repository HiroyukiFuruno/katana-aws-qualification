## fund-cidr-001
- locale: pt
- revision: 3
- correct: A
- asset SHA: 054cff198a13bcc6d41fdc17f2741ea4be99907c488e5def80417c887880f195
- question SHA: 46ea86ef9d4d4a25ad6ea45eea7a06e3dce8209fcf012ba990d05e4f4bde7cc4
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
      "text": "/26 é um intervalo mais estreito que /24",
      "explanation": "Correto. /26 tem 6 bits de host e contém 64 endereços."
    },
    {
      "id": "B",
      "text": "/26 é um intervalo mais amplo que /24",
      "explanation": "Quanto maior o comprimento do prefixo, mais estreito é o intervalo de endereços."
    },
    {
      "id": "C",
      "text": "O prefixo representa um número de porta.",
      "explanation": "O número após a barra em CIDR é o número de bits da parte de rede."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cidr-001",
  "objectiveId": "cidr",
  "prompt": "Um administrador de rede está comparando os blocos CIDR IPv4 10.0.0.0/24 e 10.0.0.0/26, que têm o mesmo endereço inicial. Selecione uma afirmação correta sobre a relação entre os dois intervalos de endereços.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "correct",
  "source": {
    "label": "Blocos CIDR de sub-rede",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Prefixo e intervalo",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

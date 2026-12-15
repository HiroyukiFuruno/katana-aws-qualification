## fund-cidr-105
- locale: pt
- revision: 2
- correct: B
- asset SHA: 054cff198a13bcc6d41fdc17f2741ea4be99907c488e5def80417c887880f195
- question SHA: fffe2d51d7574217f990f9bedd1969f9880b6511328922105927ec0de09f82d6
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
      "text": "64",
      "explanation": "Cinco endereços são reservados."
    },
    {
      "id": "B",
      "text": "59",
      "explanation": "Correto. Subtraia os 5 endereços reservados de 64."
    },
    {
      "id": "C",
      "text": "60",
      "explanation": "Está incorreto porque os 4 primeiros endereços e o último endereço são reservados."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-105",
  "objectiveId": "reserved",
  "prompt": "Um engenheiro de projeto usa uma sub-rede IPv4 /26 comum com um intervalo de endereços alocado pela AWS. Excluindo os endereços reservados pela AWS, quantos endereços IPv4 podem ser atribuídos a recursos? Selecione um número correto.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "correct",
  "source": {
    "label": "Blocos CIDR de sub-rede",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "IPs reservados",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

## fund-cidr-107
- locale: pt
- revision: 2
- correct: A
- asset SHA: 054cff198a13bcc6d41fdc17f2741ea4be99907c488e5def80417c887880f195
- question SHA: f73028f9996848571dd989a48842b2959102e194005032288ea7448ddc5a758e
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
      "text": "Atribuir um IP reservado como endereço de EC2 quando houver escassez de endereços",
      "explanation": "Correto. Em geral, os IPs reservados não podem ser atribuídos a recursos."
    },
    {
      "id": "B",
      "text": "Estimar o CIDR necessário incluindo a quantidade de IPs reservados",
      "explanation": "Isso permite determinar corretamente o número de endereços disponíveis."
    },
    {
      "id": "C",
      "text": "A quantidade de endereços reservados afeta o planejamento da capacidade do CIDR",
      "explanation": "Eles reduzem o número de endereços disponíveis."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cidr-107",
  "objectiveId": "reserved",
  "prompt": "Em uma VPC em execução, um engenheiro de operações está investigando uma escassez de endereços IPv4. Em relação aos endereços reservados pela AWS em uma sub-rede, selecione uma ação incorreta.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Blocos CIDR de sub-rede",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Tratamento dos endereços reservados",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

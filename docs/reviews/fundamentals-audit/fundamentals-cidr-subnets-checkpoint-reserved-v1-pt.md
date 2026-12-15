## fundamentals.cidr-subnets.checkpoint.reserved.v1
- locale: pt
- revision: 2
- correct: A
- asset SHA: 054cff198a13bcc6d41fdc17f2741ea4be99907c488e5def80417c887880f195
- question SHA: afdfd13a768b12a95e5e25c58a2ff56a2f6ce9ec7524c1e25ece672f75fdac6b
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
  "id": "fundamentals.cidr-subnets.checkpoint.reserved.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "Determine a capacidade após subtrair os endereços IP reservados pela AWS",
  "prompt": "Use uma sub-rede IPv4 /28 da AWS. Selecione uma estimativa correta do número de endereços disponíveis.",
  "choices": [
    {
      "id": "A",
      "text": "Subtraia os 5 endereços reservados dos 16",
      "explanation": "Correto."
    },
    {
      "id": "B",
      "text": "Atribua todos os 16 endereços à EC2",
      "explanation": "Os endereços IP reservados devem ser excluídos."
    },
    {
      "id": "C",
      "text": "O número de endereços reservados é determinado pelo número de tabelas de rotas",
      "explanation": "As reservas são uma regra das sub-redes IPv4."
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
  "sectionId": "reserved",
  "objectiveId": "reserved",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

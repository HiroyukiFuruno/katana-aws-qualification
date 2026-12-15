## fund-cidr-103
- locale: pt
- revision: 3
- correct: A,D
- asset SHA: 054cff198a13bcc6d41fdc17f2741ea4be99907c488e5def80417c887880f195
- question SHA: 90cf4bb9310c6a320834d6ff4463448f1b2ee160424d5e5225d090c11174a5a3
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html|https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html=>https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "10.0.0.64/26",
      "explanation": "Como está contido em 10.0.0.0/25, ele se sobrepõe à sub-rede existente."
    },
    {
      "id": "B",
      "text": "10.0.0.128/26",
      "explanation": "Ele está fora do /25 existente e dentro da VPC."
    },
    {
      "id": "C",
      "text": "10.0.0.192/26",
      "explanation": "Ele está fora do /25 existente e dentro da VPC."
    },
    {
      "id": "D",
      "text": "10.0.1.0/26",
      "explanation": "Ele não está contido em 10.0.0.0/24 da VPC, portanto não pode ser atribuído a esta VPC."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cidr-103",
  "objectiveId": "planning",
  "prompt": "Um projetista está adicionando uma nova sub-rede /26 ao CIDR IPv4 da VPC 10.0.0.0/24. 10.0.0.0/25 já está em uso. Selecione duas candidatas incorretas para a adição.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "planning",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Fundamentos de sub-redes da VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "Sub-redes adicionais",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

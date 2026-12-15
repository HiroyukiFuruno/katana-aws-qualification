## fundamentals.cidr-subnets.checkpoint.planning.v1
- locale: it
- revision: 2
- correct: A
- asset SHA: 2c51966a7599b6349998caaa4eb4bcc88b783c1609f29cdf48fecf3c6b5166e6
- question SHA: 410a6a917eb144b156b0f4c1fcbd08c1032a47bd2f3852d05ee6522917211a99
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。CIDR、subnet、route table、security groupの意味境界を保持。
- condition-change: 条件変更: CIDR/zone/routeを変えてもaddress range、subnet boundary、route target、stateful SGを分離して確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.planning.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "Mantieni le sottoreti all’interno della VPC ed evita le sovrapposizioni",
  "prompt": "Dividi la VPC 10.0.0.0/24 in 10.0.0.0/25 e 10.0.0.128/25. Seleziona una verifica corretta.",
  "choices": [
    {
      "id": "A",
      "text": "Verifica che entrambe siano all’interno della VPC e non si sovrappongano",
      "explanation": "Corretto."
    },
    {
      "id": "B",
      "text": "La sovrapposizione viene risolta dalla priorità della tabella di routing",
      "explanation": "La sovrapposizione dei CIDR delle sottoreti non è consentita."
    },
    {
      "id": "C",
      "text": "Determina l’inclusione basandoti solo sul nome",
      "explanation": "Verifica utilizzando gli intervalli numerici."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Nozioni di base sulle sottoreti VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "planning",
  "objectiveId": "planning",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

## fund-cidr-103
- locale: it
- revision: 3
- correct: A,D
- asset SHA: 2c51966a7599b6349998caaa4eb4bcc88b783c1609f29cdf48fecf3c6b5166e6
- question SHA: c86221349f94425ca0f22f2332410e8ca07549b1ed3c3c5b98c27104426941b9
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "10.0.0.64/26",
      "explanation": "Poiché è contenuto in 10.0.0.0/25, si sovrappone alla sottorete esistente."
    },
    {
      "id": "B",
      "text": "10.0.0.128/26",
      "explanation": "Si trova al di fuori del /25 esistente e rientra nella VPC."
    },
    {
      "id": "C",
      "text": "10.0.0.192/26",
      "explanation": "Si trova al di fuori del /25 esistente e rientra nella VPC."
    },
    {
      "id": "D",
      "text": "10.0.1.0/26",
      "explanation": "Non rientra nell’intervallo 10.0.0.0/24 della VPC, quindi non può essere assegnato a questa VPC."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cidr-103",
  "objectiveId": "planning",
  "prompt": "Un progettista aggiunge una nuova sottorete /26 al CIDR IPv4 10.0.0.0/24 della VPC. 10.0.0.0/25 è già in uso. Seleziona due candidati errati per l’aggiunta.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "planning",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Nozioni di base sulle sottoreti VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "Sottoreti aggiuntive",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

## fund-cidr-102
- locale: it
- revision: 2
- correct: B
- asset SHA: 2c51966a7599b6349998caaa4eb4bcc88b783c1609f29cdf48fecf3c6b5166e6
- question SHA: 4cf8848e63d1622306527b3332f47786fe4a25a2d63be0557102d421d54a0bb2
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
      "text": "Verificare che il CIDR candidato sia compreso nel CIDR della VPC",
      "explanation": "Una sottorete deve essere contenuta nella VPC."
    },
    {
      "id": "B",
      "text": "È possibile usare lo stesso CIDR se le AZ sono diverse",
      "explanation": "Corretto. I CIDR delle sottoreti nella stessa VPC non possono sovrapporsi, indipendentemente dall’AZ."
    },
    {
      "id": "C",
      "text": "Confrontare gli indirizzi iniziale e finale per verificare la sovrapposizione",
      "explanation": "Verificare gli intervalli numerici."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-102",
  "objectiveId": "planning",
  "prompt": "Un amministratore di rete crea sottoreti in due zone di disponibilità della stessa VPC. Quando assegna un CIDR IPv4 a ciascuna sottorete, seleziona un’affermazione errata.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "planning",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Nozioni di base sulle sottoreti VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "Nessuna sovrapposizione",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

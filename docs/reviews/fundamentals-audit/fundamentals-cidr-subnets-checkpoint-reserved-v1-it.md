## fundamentals.cidr-subnets.checkpoint.reserved.v1
- locale: it
- revision: 2
- correct: A
- asset SHA: 2c51966a7599b6349998caaa4eb4bcc88b783c1609f29cdf48fecf3c6b5166e6
- question SHA: 7a79adbb45ef491d091b7c1cdcbd44f00aa5402c28f7c807d49a6e3be236fef9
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.reserved.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "Determina la capacità dopo aver sottratto gli indirizzi IP riservati da AWS",
  "prompt": "Utilizza una sottorete IPv4 /28 di AWS. Seleziona una stima corretta del numero di indirizzi disponibili.",
  "choices": [
    {
      "id": "A",
      "text": "Sottrai i 5 indirizzi riservati dai 16",
      "explanation": "Corretto."
    },
    {
      "id": "B",
      "text": "Assegna tutti i 16 indirizzi a EC2",
      "explanation": "Gli indirizzi IP riservati devono essere esclusi."
    },
    {
      "id": "C",
      "text": "Il numero di indirizzi riservati è determinato dal numero di tabelle di routing",
      "explanation": "Le prenotazioni sono una regola delle sottoreti IPv4."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Blocchi CIDR delle sottoreti",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "reserved",
  "objectiveId": "reserved",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

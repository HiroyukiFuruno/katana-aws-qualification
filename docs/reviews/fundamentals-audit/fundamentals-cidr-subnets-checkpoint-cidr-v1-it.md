## fundamentals.cidr-subnets.checkpoint.cidr.v1
- locale: it
- revision: 2
- correct: A
- asset SHA: 2c51966a7599b6349998caaa4eb4bcc88b783c1609f29cdf48fecf3c6b5166e6
- question SHA: d2fcdd74333d8ee66f8d32a6a48c9e9976f98c7faa83ffc5dbc4077f2a1cb62b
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
  "id": "fundamentals.cidr-subnets.checkpoint.cidr.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "La lunghezza del prefisso determina l’intervallo di indirizzi",
  "prompt": "Dividi 10.0.0.0/24 in sottoreti /26. Seleziona un’affermazione corretta.",
  "choices": [
    {
      "id": "A",
      "text": "Ogni /26 contiene 64 indirizzi e può essere disposto in modo contiguo",
      "explanation": "Corretto."
    },
    {
      "id": "B",
      "text": "Ogni /26 contiene 256 indirizzi e si sovrappone",
      "explanation": "Un /26 contiene 64 indirizzi."
    },
    {
      "id": "C",
      "text": "La modifica della lunghezza del prefisso non cambia l’intervallo di indirizzi.",
      "explanation": "Determina la lunghezza della parte host."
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
  "sectionId": "cidr",
  "objectiveId": "cidr",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

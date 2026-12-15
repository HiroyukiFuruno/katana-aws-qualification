## fund-cidr-001
- locale: it
- revision: 3
- correct: A
- asset SHA: 2c51966a7599b6349998caaa4eb4bcc88b783c1609f29cdf48fecf3c6b5166e6
- question SHA: 3cec546e97f92ff28ff9d5f0914231ba7a9fb201b88e5812ef5bb86e876c5a57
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "/26 è un intervallo più ristretto di /24",
      "explanation": "Corretto. /26 ha 6 bit host e contiene 64 indirizzi."
    },
    {
      "id": "B",
      "text": "/26 è un intervallo più ampio di /24",
      "explanation": "Quanto maggiore è la lunghezza del prefisso, tanto più ristretto è l’intervallo di indirizzi."
    },
    {
      "id": "C",
      "text": "Il prefisso rappresenta un numero di porta.",
      "explanation": "In CIDR, il numero dopo la barra indica il numero di bit della parte di rete."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cidr-001",
  "objectiveId": "cidr",
  "prompt": "Un amministratore di rete sta confrontando i blocchi CIDR IPv4 10.0.0.0/24 e 10.0.0.0/26, che hanno lo stesso indirizzo iniziale. Seleziona un’affermazione corretta sulla relazione tra i due intervalli di indirizzi.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "correct",
  "source": {
    "label": "Blocchi CIDR di sottorete",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Prefisso e intervallo",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

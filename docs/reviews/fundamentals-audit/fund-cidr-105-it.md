## fund-cidr-105
- locale: it
- revision: 2
- correct: B
- asset SHA: 2c51966a7599b6349998caaa4eb4bcc88b783c1609f29cdf48fecf3c6b5166e6
- question SHA: a3148d7175af40a04e7be6b9d4a9a9457cd29974a12c818505ea99bdd0109467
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
      "text": "64",
      "explanation": "Cinque indirizzi sono riservati."
    },
    {
      "id": "B",
      "text": "59",
      "explanation": "Corretto. Sottrai i 5 indirizzi riservati da 64."
    },
    {
      "id": "C",
      "text": "60",
      "explanation": "Non è corretto perché sono riservati i primi 4 indirizzi e l’ultimo indirizzo."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-105",
  "objectiveId": "reserved",
  "prompt": "Un tecnico di progettazione utilizza una normale sottorete IPv4 /26 con un intervallo di indirizzi allocato da AWS. Escludendo gli indirizzi riservati da AWS, quanti indirizzi IPv4 possono essere assegnati alle risorse? Seleziona un numero corretto.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "correct",
  "source": {
    "label": "Blocchi CIDR delle sottoreti",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Indirizzi IP riservati",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

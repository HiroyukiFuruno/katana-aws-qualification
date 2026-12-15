## fund-cidr-101
- locale: it
- revision: 3
- correct: C
- asset SHA: 2c51966a7599b6349998caaa4eb4bcc88b783c1609f29cdf48fecf3c6b5166e6
- question SHA: ad3a86bf3e3d044b4b3460396a57dd6d2e86181ec5c4d765c178678e477ff568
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
      "text": "/24 rappresenta 256 indirizzi IPv4",
      "explanation": "È 2 elevato all’ottava potenza."
    },
    {
      "id": "B",
      "text": "/26 rappresenta 64 indirizzi IPv4",
      "explanation": "È 2 elevato alla sesta potenza."
    },
    {
      "id": "C",
      "text": "Due blocchi /26 consecutivi hanno lo stesso intervallo di /24",
      "explanation": "Due blocchi /26 adiacenti contengono complessivamente 128 indirizzi. Questo intervallo corrisponde a /25 e non costituisce l’intero intervallo /24 di 256 indirizzi."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cidr-101",
  "objectiveId": "cidr",
  "prompt": "Un progettista ha assegnato 10.0.0.0/26 e 10.0.0.64/26 all’interno di 10.0.0.0/24. Per determinare se la parte restante può essere utilizzata per un’altra sottorete, seleziona un’affermazione errata su IPv4 CIDR.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Blocchi CIDR di sottorete",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Calcolo dell’intervallo",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

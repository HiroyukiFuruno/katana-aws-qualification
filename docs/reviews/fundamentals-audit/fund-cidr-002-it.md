## fund-cidr-002
- locale: it
- revision: 3
- correct: B
- asset SHA: 2c51966a7599b6349998caaa4eb4bcc88b783c1609f29cdf48fecf3c6b5166e6
- question SHA: e3e9e770bb79ba3bbb4c8a97bb9d8e102e567776833575a15b7383af3e37d1ae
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
      "text": "/25",
      "explanation": "/25 lo divide in due parti uguali."
    },
    {
      "id": "B",
      "text": "/26",
      "explanation": "Corretto. Lo divide in quattro parti uguali da 64 indirizzi ciascuna."
    },
    {
      "id": "C",
      "text": "/24",
      "explanation": "Non divide l’intervallo."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-002",
  "objectiveId": "cidr",
  "prompt": "Un progettista vuole dividere completamente il 10.0.0.0/24 assegnato a un VPC in quattro sottoreti non sovrapposte della stessa dimensione. Seleziona una lunghezza del prefisso corretta per ogni sottorete.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "correct",
  "source": {
    "label": "Blocchi CIDR di sottorete",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Quattro parti uguali",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

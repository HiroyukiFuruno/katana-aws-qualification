## fund-cidr-101
- locale: de
- revision: 3
- correct: C
- asset SHA: 51550f5d058575e1aba7244d75555f304a8c155aa0663d6bf0e4a6b2cd56b15b
- question SHA: c184309728c8da1bd2d6f76fecda548d053692c5262af5cbab701eeab556eb67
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "/24 steht für 256 IPv4-Adressen",
      "explanation": "Das ist 2 hoch 8."
    },
    {
      "id": "B",
      "text": "/26 steht für 64 IPv4-Adressen",
      "explanation": "Das ist 2 hoch 6."
    },
    {
      "id": "C",
      "text": "Zwei aufeinanderfolgende /26-Blöcke haben denselben Bereich wie /24",
      "explanation": "Zwei benachbarte /26-Blöcke enthalten insgesamt 128 Adressen. Dieser Bereich entspricht /25 und bildet nicht den gesamten /24-Bereich mit 256 Adressen."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cidr-101",
  "objectiveId": "cidr",
  "prompt": "Ein Designer hat innerhalb von 10.0.0.0/24 die Bereiche 10.0.0.0/26 und 10.0.0.64/26 zugewiesen. Wählen Sie bei der Beurteilung, ob der verbleibende Bereich für ein weiteres Subnetz verwendet werden kann, eine falsche Aussage zu IPv4-CIDR aus.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Subnetz-CIDR-Blöcke",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Berechnung des Bereichs",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

## fundamentals.cidr-subnets.checkpoint.cidr.v1
- locale: de
- revision: 2
- correct: A
- asset SHA: 51550f5d058575e1aba7244d75555f304a8c155aa0663d6bf0e4a6b2cd56b15b
- question SHA: 7e70c24276e8fed1a07d4ac9214e599adc285c7133da1b1e57d3e6150c29d7dc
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.cidr.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "Die Präfixlänge bestimmt den Adressbereich",
  "prompt": "Teilen Sie 10.0.0.0/24 in /26-Subnetze auf. Wählen Sie eine richtige Aussage aus.",
  "choices": [
    {
      "id": "A",
      "text": "Jedes /26 umfasst 64 Adressen und kann zusammenhängend angeordnet werden",
      "explanation": "Richtig."
    },
    {
      "id": "B",
      "text": "Jedes /26 umfasst 256 Adressen und überschneidet sich",
      "explanation": "Ein /26 umfasst 64 Adressen."
    },
    {
      "id": "C",
      "text": "Durch eine Änderung der Präfixlänge ändert sich der Adressbereich nicht.",
      "explanation": "Sie bestimmt die Länge des Hostteils."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Subnetz-CIDR-Blöcke",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "cidr",
  "objectiveId": "cidr",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

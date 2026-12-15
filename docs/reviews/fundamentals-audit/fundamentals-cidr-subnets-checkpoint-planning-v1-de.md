## fundamentals.cidr-subnets.checkpoint.planning.v1
- locale: de
- revision: 2
- correct: A
- asset SHA: 51550f5d058575e1aba7244d75555f304a8c155aa0663d6bf0e4a6b2cd56b15b
- question SHA: 4456fe29c42bac49a5689d7b1c678a4e4f6913fafba768c54e800ed768c2b5a3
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。CIDR、subnet、route table、security groupの意味境界を保持。
- condition-change: 条件変更: CIDR/zone/routeを変えてもaddress range、subnet boundary、route target、stateful SGを分離して確認する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.planning.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "Halten Sie Subnetze innerhalb der VPC und vermeiden Sie Überschneidungen",
  "prompt": "Teilen Sie die VPC 10.0.0.0/24 in 10.0.0.0/25 und 10.0.0.128/25 auf. Wählen Sie eine richtige Prüfung aus.",
  "choices": [
    {
      "id": "A",
      "text": "Prüfen Sie, ob sich beide innerhalb der VPC befinden und nicht überschneiden",
      "explanation": "Richtig."
    },
    {
      "id": "B",
      "text": "Die Überschneidung wird durch die Priorität der Routing-Tabelle behoben",
      "explanation": "Sich überschneidende Subnetz-CIDRs sind nicht zulässig."
    },
    {
      "id": "C",
      "text": "Bestimmen Sie die Zugehörigkeit allein anhand des Namens",
      "explanation": "Prüfen Sie anhand der numerischen Bereiche."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Grundlagen der VPC-Subnetze",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "planning",
  "objectiveId": "planning",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

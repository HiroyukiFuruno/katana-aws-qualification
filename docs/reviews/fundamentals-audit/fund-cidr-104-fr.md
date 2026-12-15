## fund-cidr-104
- locale: fr
- revision: 3
- correct: A,B
- asset SHA: c79c81fd680903da2e3c1a0a29dac1306a36221e735b6878baf90e7abcca5c91
- question SHA: eaa7ee4f997efbfbd005c5facb7cb400421f6010f08a654c550e05a83e2b4fd5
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "Être entièrement inclus dans le CIDR du VPC",
      "explanation": "Correct."
    },
    {
      "id": "B",
      "text": "Ne pas chevaucher les sous-réseaux existants",
      "explanation": "Correct."
    },
    {
      "id": "C",
      "text": "Avoir un nom de sous-réseau différent des noms existants",
      "explanation": "Un nom n’élimine pas le chevauchement de CIDR."
    },
    {
      "id": "D",
      "text": "Disposer d’une table de routage distincte",
      "explanation": "Une table de routage ne détermine pas si un CIDR est valide."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cidr-104",
  "objectiveId": "planning",
  "prompt": "Un administrateur réseau attribue un autre sous-réseau à un VPC tout en conservant les sous-réseaux existants. Sélectionnez deux conditions auxquelles le CIDR IPv4 candidat doit satisfaire.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "planning",
  "selectionPolarity": "correct",
  "source": {
    "label": "Principes de base des sous-réseaux VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "Ordre de planification",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

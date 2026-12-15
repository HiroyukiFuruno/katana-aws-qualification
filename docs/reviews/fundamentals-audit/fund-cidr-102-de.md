## fund-cidr-102
- locale: de
- revision: 2
- correct: B
- asset SHA: 51550f5d058575e1aba7244d75555f304a8c155aa0663d6bf0e4a6b2cd56b15b
- question SHA: ba3d18484c14084e7c3a15d2f032e1786a2af7cab4ecebb2cfe52e86c0cdb836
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "Überprüfen, ob sich das vorgeschlagene CIDR innerhalb des VPC-CIDR befindet",
      "explanation": "Ein Subnetz muss innerhalb der VPC liegen."
    },
    {
      "id": "B",
      "text": "Dasselbe CIDR kann verwendet werden, wenn die AZs unterschiedlich sind",
      "explanation": "Richtig. Die Subnetz-CIDRs innerhalb derselben VPC dürfen sich unabhängig von der AZ nicht überschneiden."
    },
    {
      "id": "C",
      "text": "Start- und Endadressen vergleichen, um eine Überschneidung zu prüfen",
      "explanation": "Prüfen Sie die numerischen Bereiche."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-102",
  "objectiveId": "planning",
  "prompt": "Ein Netzwerkadministrator erstellt Subnetze in zwei Availability Zones derselben VPC. Wählen Sie beim Zuweisen eines IPv4-CIDR zu jedem Subnetz eine falsche Aussage aus.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "planning",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Grundlagen zu VPC-Subnetzen",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "Keine Überschneidung",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

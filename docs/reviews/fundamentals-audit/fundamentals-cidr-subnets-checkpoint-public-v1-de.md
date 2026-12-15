## fundamentals.cidr-subnets.checkpoint.public.v1
- locale: de
- revision: 2
- correct: A
- asset SHA: 51550f5d058575e1aba7244d75555f304a8c155aa0663d6bf0e4a6b2cd56b15b
- question SHA: 8a62f76d6a3db638188b482e04373d8007f162efe422295adbc2922cafa29636
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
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
  "id": "fundamentals.cidr-subnets.checkpoint.public.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "Bedingungen für externe Konnektivität prüfen",
  "prompt": "Die EC2-Instanz verfügt über eine öffentliche IPv4-Adresse, aber in der Routing-Tabelle des Subnetzes gibt es keine IGW-Route. Wählen Sie eine richtige Einschätzung aus.",
  "choices": [
    {
      "id": "A",
      "text": "Eine öffentliche IPv4-Adresse allein erfüllt die Voraussetzungen für die Erreichbarkeit des Internets nicht.",
      "explanation": "Richtig. Zusätzlich ist eine Route zu einem IGW erforderlich."
    },
    {
      "id": "B",
      "text": "Eine Route kann ausschließlich mit einer NACL erstellt werden.",
      "explanation": "Eine NACL bewertet Berechtigungen, erstellt aber keine Routen."
    },
    {
      "id": "C",
      "text": "Durch eine Änderung des CIDR wird ein IGW überflüssig.",
      "explanation": "Für die externe Erreichbarkeit ist eine geeignete Gateway-Route erforderlich."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Routing-Tabellen von Subnetzen",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "public",
  "objectiveId": "public",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

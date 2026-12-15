## fund-cidr-108
- locale: de
- revision: 2
- correct: A,B
- asset SHA: 51550f5d058575e1aba7244d75555f304a8c155aa0663d6bf0e4a6b2cd56b15b
- question SHA: 402d9f95519609d4490b1099cbf769f06d16dd0e957b7cd7a976f31340f49602
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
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
      "text": "Die Routing-Tabelle des Subnetzes enthält eine ausgehende Route zum IGW",
      "explanation": "Richtig. Das IGW ist das Routenziel."
    },
    {
      "id": "B",
      "text": "EC2 besitzt eine öffentliche IPv4-Adresse oder eine Elastic IP",
      "explanation": "Richtig. Dies ist für die IPv4-Erreichbarkeit über das IGW erforderlich."
    },
    {
      "id": "C",
      "text": "Der Subnetzname lautet public",
      "explanation": "Ein Name bestimmt nicht die Erreichbarkeit."
    },
    {
      "id": "D",
      "text": "Der CIDR lautet 10.0.0.0/24",
      "explanation": "Die Zahlen des CIDR allein bestimmen nicht, ob etwas öffentlich erreichbar ist."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cidr-108",
  "objectiveId": "public",
  "prompt": "Ein Webadministrator nimmt direkte HTTPS-Verbindungen über IPv4 von Benutzern im Internet zu EC2 an. Das Lauschen der Anwendung und die Kommunikationsberechtigungen sind bereits konfiguriert. Wählen Sie zwei erforderliche Adressierungs- und Routingbedingungen aus.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "correct",
  "source": {
    "label": "Routing-Tabellen von Subnetzen",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "Voraussetzungen für öffentlichen Zugriff",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

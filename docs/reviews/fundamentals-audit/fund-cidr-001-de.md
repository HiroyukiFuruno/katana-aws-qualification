## fund-cidr-001
- locale: de
- revision: 3
- correct: A
- asset SHA: 51550f5d058575e1aba7244d75555f304a8c155aa0663d6bf0e4a6b2cd56b15b
- question SHA: 37d8488e13079d59fce0142bd4894686ca1181396dda0322e9fbf85869ead88d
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
      "text": "/26 ist ein kleinerer Bereich als /24",
      "explanation": "Richtig. /26 hat 6 Host-Bits und umfasst 64 Adressen."
    },
    {
      "id": "B",
      "text": "/26 ist ein größerer Bereich als /24",
      "explanation": "Je länger die Präfixlänge ist, desto kleiner ist der Adressbereich."
    },
    {
      "id": "C",
      "text": "Das Präfix stellt eine Portnummer dar.",
      "explanation": "Die Zahl nach dem Schrägstrich in CIDR gibt die Anzahl der Bits im Netzwerkteil an."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cidr-001",
  "objectiveId": "cidr",
  "prompt": "Ein Netzwerkadministrator vergleicht die IPv4-CIDR-Blöcke 10.0.0.0/24 und 10.0.0.0/26 mit derselben Startadresse. Wählen Sie eine richtige Aussage zum Verhältnis der beiden Adressbereiche aus.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "correct",
  "source": {
    "label": "Subnetz-CIDR-Blöcke",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Präfix und Bereich",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

## fundamentals.cidr-subnets.checkpoint.reserved.v1
- locale: de
- revision: 2
- correct: A
- asset SHA: 51550f5d058575e1aba7244d75555f304a8c155aa0663d6bf0e4a6b2cd56b15b
- question SHA: 3a967a18477aad17961f2fa0de424c729a4938cfd9875aec38180a5af3e02e74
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
  "id": "fundamentals.cidr-subnets.checkpoint.reserved.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "Bestimmen Sie die Kapazität nach Abzug der von AWS reservierten IP-Adressen",
  "prompt": "Verwenden Sie ein AWS-IPv4-/28-Subnetz. Wählen Sie eine richtige Schätzung der Anzahl verfügbarer Adressen aus.",
  "choices": [
    {
      "id": "A",
      "text": "Ziehen Sie 5 reservierte Adressen von 16 ab",
      "explanation": "Richtig."
    },
    {
      "id": "B",
      "text": "Weisen Sie alle 16 Adressen EC2 zu",
      "explanation": "Reservierte IP-Adressen müssen ausgeschlossen werden."
    },
    {
      "id": "C",
      "text": "Die Anzahl reservierter Adressen wird durch die Anzahl der Routing-Tabellen bestimmt",
      "explanation": "Reservierungen sind eine Regel für IPv4-Subnetze."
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
  "sectionId": "reserved",
  "objectiveId": "reserved",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

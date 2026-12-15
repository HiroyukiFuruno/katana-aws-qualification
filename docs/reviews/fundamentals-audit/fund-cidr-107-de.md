## fund-cidr-107
- locale: de
- revision: 2
- correct: A
- asset SHA: 51550f5d058575e1aba7244d75555f304a8c155aa0663d6bf0e4a6b2cd56b15b
- question SHA: bd0169dc7af6e49e69d243836d6a53bbba02449ad5694190e89844fa0d1e18c9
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
      "text": "Bei unzureichenden Adressen eine reservierte IP-Adresse als EC2-Adresse zuweisen",
      "explanation": "Richtig. Reservierte IP-Adressen können Ressourcen normalerweise nicht zugewiesen werden."
    },
    {
      "id": "B",
      "text": "Den erforderlichen CIDR-Block unter Einbeziehung der Anzahl reservierter IP-Adressen schätzen",
      "explanation": "So lässt sich die Anzahl der nutzbaren Adressen korrekt bestimmen."
    },
    {
      "id": "C",
      "text": "Die Anzahl reservierter Adressen wirkt sich auf die CIDR-Kapazitätsplanung aus",
      "explanation": "Sie verringern die Anzahl der nutzbaren Adressen."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cidr-107",
  "objectiveId": "reserved",
  "prompt": "In einer aktiven VPC untersucht ein Betriebsingenieur einen Mangel an IPv4-Adressen. Wählen Sie im Hinblick auf die von AWS in einem Subnetz reservierten Adressen eine falsche Maßnahme aus.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Subnetz-CIDR-Blöcke",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Umgang mit reservierten Adressen",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

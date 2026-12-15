## fund-cidr-109
- locale: de
- revision: 2
- correct: B,D
- asset SHA: 51550f5d058575e1aba7244d75555f304a8c155aa0663d6bf0e4a6b2cd56b15b
- question SHA: e54800b7a1dd21c31d48af91418e7bf58adc79404f4cd49c6fa3bca737410278
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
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
      "text": "Die IGW-Route in der relevanten Routing-Tabelle prüfen",
      "explanation": "Damit werden die Erreichbarkeitsbedingungen geprüft."
    },
    {
      "id": "B",
      "text": "Die Routing-Tabelle nicht prüfen, weil der Subnetzname public lautet",
      "explanation": "Richtig. Der Name ist kein Beleg."
    },
    {
      "id": "C",
      "text": "Die Berechtigung für Port 443 und den Listener des Dienstes prüfen",
      "explanation": "Dies sind neben dem Routing notwendige Bedingungen."
    },
    {
      "id": "D",
      "text": "Nur den CIDR prüfen und Port und Listener nicht überprüfen",
      "explanation": "Richtig. Der CIDR allein erfüllt die Verbindungsbedingungen nicht."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cidr-109",
  "objectiveId": "public",
  "prompt": "Ein Betriebsadministrator untersucht, warum ein Benutzer aus dem Internet keine HTTPS-Verbindung zu einer Webanwendung auf EC2 mit einer öffentlichen IPv4-Adresse herstellen kann. Wählen Sie zwei falsche Untersuchungsansätze aus.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon-VPC-Sicherheitsgruppenregeln",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Untersuchung fehlender öffentlicher Erreichbarkeit",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

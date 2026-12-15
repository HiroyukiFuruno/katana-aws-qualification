## fund-cidr-110
- locale: de
- revision: 2
- correct: B,C
- asset SHA: 51550f5d058575e1aba7244d75555f304a8c155aa0663d6bf0e4a6b2cd56b15b
- question SHA: 2f6650d6f8a872d3a36bd0f1d3b1264d4dbb4c9c0386222e0e1520fd7818be98
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html|https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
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
      "text": "Nur die erforderlichen Eingangspunkte in öffentliche Routen aufnehmen und die ausgehenden Anforderungen der anderen Schichten separat entwerfen",
      "explanation": "Es ist angemessen, die öffentlichen Eingangspunkte zu begrenzen und die ausgehende Kommunikation der internen Schichten separat zu betrachten."
    },
    {
      "id": "B",
      "text": "Wenn eine IGW-Route vorhanden ist, ist keine Sicherheitsgruppe erforderlich",
      "explanation": "Routing und Kommunikationsberechtigungen sind getrennte Bedingungen."
    },
    {
      "id": "C",
      "text": "Der Name private allein kann den externen Zugriff verhindern",
      "explanation": "Routen, Adressen und Berechtigungen müssen geprüft werden."
    },
    {
      "id": "D",
      "text": "Für die Webschicht öffentliche Routen bereitstellen und für die Datenbankschicht nur die erforderliche interne Kommunikation zulassen.",
      "explanation": "Dadurch werden direkte Benutzerverbindungen auf die Webschicht beschränkt und die Datenbankschicht bleibt nicht öffentlich."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cidr-110",
  "objectiveId": "public",
  "prompt": "Ein Architekt platziert drei Schichten — eine öffentliche Webschicht, eine interne Anwendungsschicht und eine Datenbankschicht — in einer VPC. Nur die Webschicht soll direkte Verbindungen aus dem Internet annehmen. Wählen Sie zwei falsche Einschätzungen zu dieser Anforderung aus.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Routing-Tabellen von Subnetzen",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "Umfang der Freigabe nach Schicht",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

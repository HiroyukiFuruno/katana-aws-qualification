## fund-cidr-105
- locale: de
- revision: 2
- correct: B
- asset SHA: 51550f5d058575e1aba7244d75555f304a8c155aa0663d6bf0e4a6b2cd56b15b
- question SHA: a26020de4edc586f21f820db092e8ee07f160c2f60458265fda10c84609868e1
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
      "text": "64",
      "explanation": "Fünf Adressen sind reserviert."
    },
    {
      "id": "B",
      "text": "59",
      "explanation": "Richtig. Ziehen Sie die 5 reservierten Adressen von 64 ab."
    },
    {
      "id": "C",
      "text": "60",
      "explanation": "Falsch, da die ersten 4 Adressen und die letzte Adresse reserviert sind."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-105",
  "objectiveId": "reserved",
  "prompt": "Ein Designtechniker verwendet ein reguläres IPv4-/26-Subnetz mit einem von AWS zugewiesenen Adressbereich. Wie viele IPv4-Adressen können Ressourcen zugewiesen werden, wenn die von AWS reservierten Adressen ausgeschlossen werden? Wählen Sie eine richtige Zahl aus.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "correct",
  "source": {
    "label": "Subnetz-CIDR-Blöcke",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Reservierte IP-Adressen",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

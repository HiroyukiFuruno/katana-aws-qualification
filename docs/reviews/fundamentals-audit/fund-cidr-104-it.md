## fund-cidr-104
- locale: it
- revision: 3
- correct: A,B
- asset SHA: 2c51966a7599b6349998caaa4eb4bcc88b783c1609f29cdf48fecf3c6b5166e6
- question SHA: a90882bbfc967e29217fa81c83626f9e9ac48bad39062ae54afc82a2e0c8a3d9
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "Essere completamente contenuto nel CIDR della VPC",
      "explanation": "Corretto."
    },
    {
      "id": "B",
      "text": "Non sovrapporsi alle sottoreti esistenti",
      "explanation": "Corretto."
    },
    {
      "id": "C",
      "text": "Avere un nome di sottorete diverso dai nomi esistenti",
      "explanation": "Un nome non elimina la sovrapposizione dei CIDR."
    },
    {
      "id": "D",
      "text": "Avere una tabella di routing separata",
      "explanation": "Una tabella di routing non determina se un CIDR è valido."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cidr-104",
  "objectiveId": "planning",
  "prompt": "Un amministratore di rete assegna un’altra sottorete a una VPC mantenendo le sottoreti esistenti. Seleziona due condizioni che il CIDR IPv4 candidato deve soddisfare.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "planning",
  "selectionPolarity": "correct",
  "source": {
    "label": "Nozioni di base sulle sottoreti VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "Ordine della pianificazione",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

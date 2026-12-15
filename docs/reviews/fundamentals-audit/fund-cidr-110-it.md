## fund-cidr-110
- locale: it
- revision: 2
- correct: B,C
- asset SHA: 2c51966a7599b6349998caaa4eb4bcc88b783c1609f29cdf48fecf3c6b5166e6
- question SHA: e64edb4dff5c4a35d3c040133c71c1319cb4a20bbbecd4bd00607a885eaa1e3f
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "Collocare solo i punti di ingresso necessari su route pubbliche e progettare separatamente i requisiti in uscita degli altri livelli",
      "explanation": "È appropriato limitare i punti di ingresso pubblici e considerare separatamente la comunicazione in uscita dei livelli interni."
    },
    {
      "id": "B",
      "text": "Se esiste una route IGW, il gruppo di sicurezza non è necessario",
      "explanation": "Routing e autorizzazioni di comunicazione sono condizioni distinte."
    },
    {
      "id": "C",
      "text": "Il solo nome private può impedire l’accesso esterno",
      "explanation": "È necessario verificare route, indirizzi e autorizzazioni."
    },
    {
      "id": "D",
      "text": "Predisporre route pubbliche per il livello Web e consentire solo la comunicazione interna necessaria al livello di database.",
      "explanation": "In questo modo le connessioni dirette degli utenti sono limitate al livello Web e si evita di esporre il livello di database."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cidr-110",
  "objectiveId": "public",
  "prompt": "Un architetto colloca tre livelli — un livello Web pubblico, un livello applicativo interno e un livello di database — in una VPC. Solo il livello Web deve accettare connessioni dirette da Internet. Seleziona due valutazioni errate relative a questo requisito.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Tabelle di routing delle sottoreti",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "Ambito di esposizione per livello",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```

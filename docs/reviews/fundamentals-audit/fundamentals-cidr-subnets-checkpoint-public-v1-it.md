## fundamentals.cidr-subnets.checkpoint.public.v1
- locale: it
- revision: 2
- correct: A
- asset SHA: 2c51966a7599b6349998caaa4eb4bcc88b783c1609f29cdf48fecf3c6b5166e6
- question SHA: 89331a90ecd200c65692a04ffdef412ae2d63236630dd3e2f1b73d89144510b7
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.public.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "Verificare le condizioni per la connettività esterna",
  "prompt": "L’istanza EC2 ha un indirizzo IPv4 pubblico, ma nella tabella di routing della sottorete non è presente alcuna route verso un IGW. Scegli una valutazione corretta.",
  "choices": [
    {
      "id": "A",
      "text": "Un indirizzo IPv4 pubblico da solo non soddisfa le condizioni per raggiungere Internet.",
      "explanation": "Corretto. È necessaria anche una route verso un IGW."
    },
    {
      "id": "B",
      "text": "È possibile creare una route usando solo una NACL.",
      "explanation": "Una NACL valuta le autorizzazioni, ma non crea route."
    },
    {
      "id": "C",
      "text": "Modificando il CIDR non è più necessario un IGW.",
      "explanation": "La raggiungibilità esterna richiede una route gateway appropriata."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Tabelle di routing delle sottoreti",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "public",
  "objectiveId": "public",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```

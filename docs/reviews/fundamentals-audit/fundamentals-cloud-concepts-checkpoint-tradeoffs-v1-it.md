## fundamentals.cloud-concepts.checkpoint.tradeoffs.v1
- locale: it
- revision: 3
- correct: A,B
- asset SHA: f4e9527ef391492689ae2cf04026e78ae6642d1bbec62b43b4d14a9fef0ba695
- question SHA: 7df0e497c904f2e55280c1f1eb991b085e57e6f386a91ee5d2202e577c033e25
- source URLs: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/
- AWS URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display sources: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html=>https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/=>https://aws.amazon.com/jp/ec2/pricing/on-demand/
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: RTO/RPOやコスト制約を変えても、単一AZ依存を避け、要件に応じて冗長化と運用コストを比較する.
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.tradeoffs.v1",
  "sectionId": "tradeoffs",
  "objectiveId": "cloud-4",
  "prompt": "Il team operativo dell'aggregazione degli ordini continua l'aggregazione giornaliera normale e si prepara a un aumento del carico per un'ora a fine mese. L'aggregazione normale deve continuare anche se una Availability Zone (AZ) si arresta. Scegli due elementi da esaminare per primi confrontando configurazioni che bilancino costo e continuità.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "Confrontare opzioni che aumentano temporaneamente la capacità di calcolo nel periodo di carico elevato di fine mese.",
      "explanation": "Aumentare la capacità in base al carico e al periodo che crescono evita di eseguire capacità in eccesso nei periodi normali."
    },
    {
      "id": "B",
      "text": "Confrontare il costo della distribuzione su più AZ con la possibilità di gestire il carico normale dopo l'arresto di una AZ.",
      "explanation": "Anche con più AZ occorre verificare che la capacità rimanente possa continuare l'aggregazione normale."
    },
    {
      "id": "C",
      "text": "Ignorare il requisito di disponibilità e scegliere la singola AZ meno costosa.",
      "explanation": "Ignorare il requisito in favore del solo costo non soddisfa la continuità necessaria."
    },
    {
      "id": "D",
      "text": "Fissare la capacità massima indipendentemente dal periodo di carico elevato.",
      "explanation": "Fissare la capacità al picco non consente di valutare il compromesso tra carico e costo."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "AWS: Regioni e zone di disponibilità",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Confrontare separatamente carico, guasti e costi",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```

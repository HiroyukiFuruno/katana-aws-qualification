## fund-cloud-111
- locale: fr
- revision: 4
- correct: A,B
- asset SHA: 149fc482487e6acd28c877f04df624865e5f1aebe22970d1edb7ac6c22d92a7e
- question SHA: 2e488c9396968dc56e00cea06a07778243f81eefd441c513a1423842bf95c6ec
- source URLs: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- AWS URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display sources: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html=>https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: data locality/法規制を変えてもRegion選定とAZ冗長化を別の要件として評価する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Avec le plan A, les trois instances de l'AZ A ne peuvent plus traiter les demandes.",
      "explanation": "Les trois instances se trouvent dans l'AZ A qui s'est arrêtée."
    },
    {
      "id": "B",
      "text": "Avec le plan B, l'instance de l'AZ B reste disponible. Vérifier si cette instance restante peut traiter le volume de commandes requis.",
      "explanation": "Le nombre d'instances restantes ne suffit pas à déterminer si la capacité de traitement requise est atteinte."
    },
    {
      "id": "C",
      "text": "Le plan A ayant plus d'instances, au moins une reste disponible.",
      "explanation": "Lorsque la même AZ s'arrête, les trois instances sont touchées."
    },
    {
      "id": "D",
      "text": "Le plan B laissant une instance, il n'est pas nécessaire de vérifier la charge requise.",
      "explanation": "Une seule instance restante ne garantit pas une capacité suffisante."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-111",
  "objectiveId": "cloud-4",
  "prompt": "Le responsable de la réception des commandes place des instances EC2 de mêmes performances et traitement : trois dans l'AZ A avec le plan A, et une dans chacune des AZ A et B avec le plan B. L'AZ A s'arrête tandis que l'AZ B fonctionne. Choisissez deux affirmations correctes sur les ressources restantes immédiatement et les vérifications nécessaires pour continuer à accepter les commandes.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS : régions et zones de disponibilité",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Comparaison du nombre d’instances et du placement",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

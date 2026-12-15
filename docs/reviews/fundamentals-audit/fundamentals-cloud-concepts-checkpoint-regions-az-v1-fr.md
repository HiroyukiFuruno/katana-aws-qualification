## fundamentals.cloud-concepts.checkpoint.regions-az.v1
- locale: fr
- revision: 3
- correct: C
- asset SHA: 149fc482487e6acd28c877f04df624865e5f1aebe22970d1edb7ac6c22d92a7e
- question SHA: fe99fe9a0faff448bdc41053214953acadafc338eda8c32785b084159c178224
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: Region障害対策なら複数Regionも検討し、AZ冗長化だけで全障害範囲を覆えるとはしない。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.regions-az.v1",
  "sectionId": "regions-az",
  "objectiveId": "cloud-3",
  "prompt": "Le responsable d'un site de commandes revoit le placement afin que, même si toutes les instances EC2 de la même zone de disponibilité (AZ) s'arrêtent, des instances EC2 de traitement restent dans un autre emplacement. Choisissez une configuration qui sépare les instances EC2 de ce périmètre de panne d'une AZ.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "C",
      "text": "Placer dans une autre AZ de la même Région des instances EC2 capables d'effectuer le même traitement.",
      "explanation": "Placer le traitement dans une autre AZ protège contre la perte de toutes les instances lorsque l'une des AZ s'arrête. Pour maintenir le site, il faut aussi vérifier les chemins de communication, les dépendances et la capacité restante."
    },
    {
      "id": "A",
      "text": "Ajouter d'autres instances dans la même AZ.",
      "explanation": "Ajouter des instances ne supprime pas le périmètre de panne commun de la même AZ."
    },
    {
      "id": "B",
      "text": "Augmenter la taille du processeur de la même instance.",
      "explanation": "Modifier la capacité ne sépare pas les instances d'une panne de l'AZ."
    },
    {
      "id": "D",
      "text": "Conserver le placement et modifier uniquement les noms affichés dans la console de gestion.",
      "explanation": "Modifier les noms ne change pas l'AZ où les instances EC2 sont placées."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS : Régions et zones de disponibilité",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Séparer les domaines de panne avec les Régions et les AZ",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```

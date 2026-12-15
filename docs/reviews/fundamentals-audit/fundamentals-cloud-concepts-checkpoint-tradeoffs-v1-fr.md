## fundamentals.cloud-concepts.checkpoint.tradeoffs.v1
- locale: fr
- revision: 3
- correct: A,B
- asset SHA: 149fc482487e6acd28c877f04df624865e5f1aebe22970d1edb7ac6c22d92a7e
- question SHA: 06f81c295068c56add7ff090db150c28f05beaef06c17719bc3f69a0721b68d9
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.tradeoffs.v1",
  "sectionId": "tradeoffs",
  "objectiveId": "cloud-4",
  "prompt": "Une équipe d'exploitation de l'agrégation des commandes poursuit l'agrégation quotidienne normale et se prépare à une hausse de charge d'une heure en fin de mois. L'agrégation normale doit continuer même si une zone de disponibilité (AZ) s'arrête. Choisissez deux éléments à examiner en premier pour comparer des configurations conciliant coût et continuité.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "Comparer des options qui augmentent temporairement la capacité de calcul pendant la période de forte charge de fin de mois.",
      "explanation": "Augmenter la capacité selon la charge et la période évite d'exécuter une capacité excédentaire en temps normal."
    },
    {
      "id": "B",
      "text": "Comparer le coût d'un déploiement sur plusieurs AZ avec la possibilité de traiter la charge normale après l'arrêt d'une AZ.",
      "explanation": "Même avec plusieurs AZ, vérifier que la capacité restante permet de poursuivre l'agrégation normale."
    },
    {
      "id": "C",
      "text": "Ignorer l'exigence de disponibilité et choisir l'unique AZ la moins chère.",
      "explanation": "Ignorer l'exigence au profit du seul coût ne satisfait pas la continuité nécessaire."
    },
    {
      "id": "D",
      "text": "Fixer la capacité maximale indépendamment de la période de forte charge.",
      "explanation": "Une capacité fixée au maximum ne permet pas d'évaluer le compromis entre charge et coût."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "AWS : Régions et zones de disponibilité",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Comparer séparément la charge, les pannes et les coûts",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```

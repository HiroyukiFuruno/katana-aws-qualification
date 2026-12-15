## fund-cloud-108
- locale: fr
- revision: 3
- correct: A,B
- asset SHA: 149fc482487e6acd28c877f04df624865e5f1aebe22970d1edb7ac6c22d92a7e
- question SHA: 643463a3ec14bc65b872ac7e3ec690ec233b458ed74562322e7723740b683e31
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
- condition-change: 条件変更: AZ数を変えても高可用性設計は複数AZ配置と依存サービスの分散を確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "L'autre serveur peut parfois prendre le relais en cas de panne d'un serveur.",
      "explanation": "Lorsqu'un seul serveur tombe en panne, un autre serveur de la même AZ peut rester disponible."
    },
    {
      "id": "B",
      "text": "En cas de panne de toute l'AZ, les deux instances peuvent être touchées.",
      "explanation": "Elles partagent le même périmètre de panne commun de l'AZ."
    },
    {
      "id": "C",
      "text": "Deux instances éliminent toujours l'impact d'une panne de l'AZ.",
      "explanation": "Augmenter le nombre d'instances ne supprime pas le périmètre de panne de l'AZ."
    },
    {
      "id": "D",
      "text": "Ajouter une AZ réplique automatiquement les données dans une autre Région.",
      "explanation": "La répartition entre AZ et la réplication entre Régions sont des configurations distinctes."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-108",
  "objectiveId": "cloud-3",
  "prompt": "Le responsable d'un site de commandes place deux instances EC2 ayant le même rôle dans la même zone de disponibilité (AZ). Choisissez deux affirmations correctes comparant la panne d'une instance EC2 à celle de toute l'AZ.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS : régions et zones de disponibilité",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Périmètre de panne commun",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

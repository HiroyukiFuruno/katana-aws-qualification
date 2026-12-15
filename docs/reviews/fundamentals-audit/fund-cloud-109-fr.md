## fund-cloud-109
- locale: fr
- revision: 3
- correct: C,D
- asset SHA: 149fc482487e6acd28c877f04df624865e5f1aebe22970d1edb7ac6c22d92a7e
- question SHA: fb5d13ab7405d3c657bbb40d3f7ceb98e26abe909b714d4d1f10e01fc6d12515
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
- condition-change: 条件変更: 障害範囲をAZからRegionへ変えても、AZ冗長化だけではRegion障害を解決しない。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Vérifier si, après l’arrêt de l’AZ-a, les communications peuvent être basculées vers la destination de traitement restante dans l’AZ-b.",
      "explanation": "Il ne suffit pas de laisser la destination de traitement disponible ; un chemin de communication permettant d’atteindre la destination de traitement dans l’AZ-b après l’arrêt de l’AZ-a est nécessaire."
    },
    {
      "id": "B",
      "text": "Même après l’arrêt de l’AZ-a, vérifier si la destination de traitement restante peut atteindre le magasin de données nécessaire.",
      "explanation": "Si le magasin de données dont dépend le traitement n’est pas accessible, le traitement ne peut pas continuer."
    },
    {
      "id": "C",
      "text": "Comme le traitement a été réparti entre deux AZ, il n’est pas nécessaire de vérifier la capacité de traitement des ressources restantes dans l’AZ-b.",
      "explanation": "Même si des ressources restent dans l’AZ-b, il est nécessaire de vérifier qu’elles peuvent gérer le volume de traitement requis."
    },
    {
      "id": "D",
      "text": "Comme le traitement a été réparti entre plusieurs AZ, la réplication des données vers une autre Region est également terminée.",
      "explanation": "Le déploiement de ressources dans plusieurs AZ ne signifie pas que la réplication des données vers une autre Region est terminée."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-109",
  "objectiveId": "cloud-3",
  "prompt": "L’équipe d’exploitation vérifie si le service peut continuer après l’arrêt de l’AZ-a, une fois le traitement des commandes réparti entre l’AZ-a et l’AZ-b. Sélectionnez deux affirmations incorrectes.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS : Régions et zones de disponibilité",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Vérification après la répartition",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

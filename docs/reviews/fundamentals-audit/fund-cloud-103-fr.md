## fund-cloud-103
- locale: fr
- revision: 3
- correct: A,B
- asset SHA: 149fc482487e6acd28c877f04df624865e5f1aebe22970d1edb7ac6c22d92a7e
- question SHA: eb801fd7b00d4c5f9892e45e3cb7a0b9fb215020256b3820466dc17f2e104a20
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: workloadを別サービスへ変えても、初期費用/運用費用と需要変動の比較を分離する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Mesurer l'utilisation normale et commencer par une configuration pouvant être augmentée jusqu'à la capacité requise avant la fin du mois.",
      "explanation": "Déterminer la capacité normale par des mesures et permettre d'augmenter le nombre d'instances pour la fin du mois."
    },
    {
      "id": "B",
      "text": "Réduire les ressources de calcul ajoutées après la fin de l'agrégation.",
      "explanation": "Cela réduit l'exécution inutile pendant les périodes de faible charge."
    },
    {
      "id": "C",
      "text": "Exécuter toujours toutes les ressources à leur niveau maximal.",
      "explanation": "Un niveau maximal permanent ne reflète pas les variations de charge dans les coûts."
    },
    {
      "id": "D",
      "text": "Ne pas vérifier les conditions ni les limites de l'ajustement automatique.",
      "explanation": "L'automatisation exige également de vérifier ses conditions et ses limites."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-103",
  "objectiveId": "cloud-1",
  "prompt": "L'équipe d'exploitation d'un système de commandes revoit les ressources de calcul car l'agrégation des commandes augmente uniquement en fin de mois. Choisissez deux méthodes pour garantir la capacité de traitement de fin de mois sans exécuter de ressources de calcul excédentaires en temps normal.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "on-demand",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Six advantages of cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "Charge qui augmente uniquement à la fin du mois",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

## fundamentals.cloud-concepts.checkpoint.on-demand.v1
- locale: fr
- revision: 3
- correct: A
- asset SHA: 149fc482487e6acd28c877f04df624865e5f1aebe22970d1edb7ac6c22d92a7e
- question SHA: 1180652d6e1a3d5b8d57538f08cbfaf7776627be1e8cba4730ecbe9d724784d2
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/=>https://aws.amazon.com/jp/ec2/pricing/on-demand/|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html=>https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 需要が長期間一定なら購入形態比較が必要だが、需要変動時の従量利用は初期費用を抑える選択肢になる。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.on-demand.v1",
  "sectionId": "on-demand",
  "objectiveId": "cloud-1",
  "prompt": "Le responsable d'exploitation d'un système comptable exécute chaque jour le même nombre d'instances EC2 à la demande pour couvrir le pic de fin de mois. La charge d'agrégation des commandes est faible en temps normal, mais il faut assez d'instances en fin de mois. Choisissez une méthode pour réduire les coûts liés à l'utilisation tout en poursuivant l'agrégation.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Mesurer la charge en temps normal et en fin de mois, n'exécuter que le nombre d'instances nécessaire en temps normal et augmenter ce nombre avant l'agrégation de fin de mois.",
      "explanation": "Adapter la capacité à la charge de chaque période réduit l'exécution inutile en temps normal tout en conservant assez d'instances pour la fin de mois."
    },
    {
      "id": "B",
      "text": "Exécuter également en temps normal le nombre d'instances nécessaire en fin de mois.",
      "explanation": "Le nombre maximal d'instances en temps normal entraîne des frais pour des instances inutiles."
    },
    {
      "id": "C",
      "text": "Sans mesurer la charge, remplacer toutes les instances EC2 par un type d'instance plus grand.",
      "explanation": "Changer seulement de type d'instance n'évalue ni le nombre ni la capacité nécessaires en temps normal et en fin de mois."
    },
    {
      "id": "D",
      "text": "Exécuter le même nombre d'instances en temps normal et en période de pointe, en supposant qu'une faible utilisation du CPU réduira les frais d'instance.",
      "explanation": "Les frais d'instances EC2 à la demande ne diminuent pas simplement parce que l'utilisation du CPU est faible."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS : Six avantages du cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Provisionner lorsque nécessaire et réévaluer la capacité requise",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```

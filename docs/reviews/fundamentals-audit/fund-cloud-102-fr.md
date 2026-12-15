## fund-cloud-102
- locale: fr
- revision: 3
- correct: B
- asset SHA: 149fc482487e6acd28c877f04df624865e5f1aebe22970d1edb7ac6c22d92a7e
- question SHA: d2fb976e2177e2a1b1fb68dfbca177c7e3d59390eef6252e478496d2cdf6b4d0
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html=>https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 利用量を事前確定できる場合でもcapacity planningの意味は変わるが、cloudの可変支出との比較軸は維持。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Vérifier les frais du disque et des données conservés.",
      "explanation": "Des frais de ressources de stockage peuvent subsister même après l'arrêt du calcul."
    },
    {
      "id": "B",
      "text": "Puisque l'instance est arrêtée, le volume EBS conservé n'entraînera lui non plus aucun frais.",
      "explanation": "Les frais de l'instance EC2 à la demande cessent à l'arrêt, mais un volume EBS conservé continue d'être facturé."
    },
    {
      "id": "C",
      "text": "Séparer les données nécessaires au redémarrage des ressources inutiles.",
      "explanation": "Confirmer le but de la conservation et organiser les exigences de coût et de redémarrage."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-102",
  "objectiveId": "cloud-1",
  "prompt": "Un responsable arrête une instance EC2 à la demande utilisée pour un traitement nocturne par lots. Il conserve le volume EBS contenant les données de résultat afin de pouvoir relancer le traitement plus tard. Choisissez le jugement incorrect concernant les coûts après l'arrêt et la gestion des ressources pour le redémarrage.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "on-demand",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Six advantages of cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "Coûts restant après l’arrêt",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

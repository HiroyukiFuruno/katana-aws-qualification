## fund-cloud-101
- locale: fr
- revision: 2
- correct: A
- asset SHA: 149fc482487e6acd28c877f04df624865e5f1aebe22970d1edb7ac6c22d92a7e
- question SHA: 93cd3f2552244ecb808235a0b06d6fdd57077a2ca99a9e97bfb5622ad33aa9b5
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 需要が一定でもelasticityではなく固定容量比較になるが、従量/需要変動ならcloud elasticityの利点が成立。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Demander des ressources de calcul lorsque nécessaire et ajuster la capacité en fonction de l’utilisation.",
      "explanation": "Les ressources à la demande sont utilisées lorsque nécessaire et ajustées en fonction de l’utilisation réelle."
    },
    {
      "id": "B",
      "text": "Fixer dès le départ le nombre maximal d’instances prévu dans plusieurs années.",
      "explanation": "Fixer le maximum ne permet pas d’ajuster la capacité en fonction de l’utilisation."
    },
    {
      "id": "C",
      "text": "Passer à la plus grande taille sans mesurer l’utilisation.",
      "explanation": "Sans mesure, il est impossible de déterminer les performances nécessaires et les coûts superflus."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cloud-101",
  "objectiveId": "cloud-1",
  "prompt": "L’équipe comptable migre vers le cloud un traitement d’agrégation interne dont la charge de calcul n’augmente qu’à la fin du mois. Choisissez une option conforme à la politique consistant à utiliser les ressources de calcul uniquement lorsque nécessaire et à ajuster la capacité en fonction de l’utilisation réelle.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "on-demand",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Six advantages of cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "Utilisation à la demande",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

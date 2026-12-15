## fund-cloud-112
- locale: fr
- revision: 4
- correct: B,C
- asset SHA: 149fc482487e6acd28c877f04df624865e5f1aebe22970d1edb7ac6c22d92a7e
- question SHA: 388e48eb0195aceb8f317b45c6d08965342e0acca5e55d77840016ab0d22913f
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html=>https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: workloadを変えても、障害検知・復旧・複数AZの設計を信頼性柱の観点で比較する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Examiner séparément la mesure de capacité contre l'afflux de commandes et la mesure de disponibilité contre l'arrêt de l'AZ-a.",
      "explanation": "La capacité et le périmètre de panne sont des objectifs différents."
    },
    {
      "id": "B",
      "text": "Augmenter la capacité de calcul permet de conserver toutes les ressources dans l'AZ-a et de continuer à accepter les commandes pendant son arrêt.",
      "explanation": "Augmenter les ressources dans la même AZ ne laisse aucune capacité utilisable lorsque cette AZ est arrêtée."
    },
    {
      "id": "C",
      "text": "Avec un déploiement sur plusieurs AZ, il n'est pas nécessaire d'examiner la charge opérationnelle ni le coût supplémentaires.",
      "explanation": "Il faut comparer les ressources, la charge opérationnelle et le coût supplémentaires de plusieurs AZ."
    },
    {
      "id": "D",
      "text": "Pour chaque configuration, vérifier le risque de capacité insuffisante et les conditions d'acceptation des commandes lorsque l'AZ-a s'arrête.",
      "explanation": "Évaluer séparément le pic de charge et la panne d'AZ permet de comparer la durée pendant laquelle chaque configuration accepte les commandes."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cloud-112",
  "objectiveId": "cloud-4",
  "prompt": "Une équipe d'exploitation étudie une configuration qui absorbe un afflux de commandes pendant une vente et continue à les accepter même si l'AZ-a s'arrête. Choisissez deux affirmations incorrectes pour évaluer cette exigence.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS : pilier de la fiabilité",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "Distinguer la charge des défaillances",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

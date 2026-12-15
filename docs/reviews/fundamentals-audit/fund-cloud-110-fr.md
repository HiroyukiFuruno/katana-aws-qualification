## fund-cloud-110
- locale: fr
- revision: 3
- correct: A
- asset SHA: 149fc482487e6acd28c877f04df624865e5f1aebe22970d1edb7ac6c22d92a7e
- question SHA: b6d4757e933e94e15f0c5a066b5c8f5755cc1c94ccb868a6d0366d5bf4649f23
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
- condition-change: 条件変更: 信頼性目標を変えても、failure recovery設計と可用性/運用手順を明示する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Si le site de commande tombe en panne, quels utilisateurs et quelles activités métier seront touchés, dans quelle mesure, et combien de minutes ou d’heures d’interruption peuvent être tolérées ?",
      "explanation": "L’impact métier et la durée d’interruption acceptable deviennent des exigences de continuité."
    },
    {
      "id": "B",
      "text": "Indépendamment de l’objectif, faut-il maximiser le nombre de ressources de calcul ?",
      "explanation": "Le nombre de ressources à lui seul ne permet pas de déterminer la capacité de traitement nécessaire ni l’étendue d’une panne."
    },
    {
      "id": "C",
      "text": "Puisque le cloud est utilisé, faut-il ne pas vérifier l’impact métier d’une interruption ni la durée d’interruption acceptable ?",
      "explanation": "Même dans le cloud, il est nécessaire de vérifier l’impact métier et la durée d’interruption acceptable."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cloud-110",
  "objectiveId": "cloud-4",
  "prompt": "L’équipe d’exploitation revoit l’architecture du système en prévision d’une interruption du site de commande. Avant de comparer les solutions, sélectionnez une question à poser aux équipes métier.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS : pilier de fiabilité",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "Évaluation de la disponibilité",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

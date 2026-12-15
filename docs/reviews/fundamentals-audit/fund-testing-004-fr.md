## fund-testing-004
- locale: fr
- revision: 3
- correct: C,D
- asset SHA: 20cf9e1b8e7f2d8004555edd27a899c2717da8e6d6237f0eff08de7f1dd0e941
- question SHA: 2b1d1b2fcc5ab10d9d4bbb1900501583834a4f936550ffd1c1e6837de1844973
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- display URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html=>https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: branchや変更頻度を変えてもCIで自動テストと品質確認を継続する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Consigner dans chaque cas de test le produit, l'adresse de livraison, l'heure de la commande et les frais de livraison attendus.",
      "explanation": "Consigner les entrées, l'heure et la valeur attendue permet de revérifier les frais dans les mêmes conditions de commande."
    },
    {
      "id": "B",
      "text": "Contrôler l'heure utilisée pendant le test et indiquer explicitement le fuseau horaire.",
      "explanation": "En harmonisant l'heure et le fuseau horaire, on peut reproduire les conditions avant et après le changement des frais."
    },
    {
      "id": "C",
      "text": "Définir comme valeur attendue des frais de livraison la valeur renvoyée par l'API de commande lors de cette exécution.",
      "explanation": "Une erreur d'implémentation serait alors incluse dans la valeur attendue ; celle-ci doit être définie à partir des spécifications."
    },
    {
      "id": "D",
      "text": "En cas d'échec, consigner uniquement le jour d'exécution et ne pas conserver l'heure de commande ni le fuseau horaire.",
      "explanation": "Les conditions ne peuvent alors pas être reproduites."
    },
    {
      "id": "E",
      "text": "Exécuter les commandes juste avant et juste après le changement dans des cas de test distincts.",
      "explanation": "Il est ainsi plus facile de déterminer de quel côté de la limite l'échec s'est produit."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-testing-004",
  "objectiveId": "test-design",
  "prompt": "Un testeur d'un site de commerce en ligne vérifie une modification de l'API de commande dans laquelle les frais de livraison changent à minuit, heure du Japon. Même après la modification, il souhaite pouvoir reproduire les frais de livraison d'une commande du même produit passée à 23:59:59 et à 00:00:01 le jour suivant. Choisissez deux conceptions de test incorrectes.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "test-design",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Conseils AWS sur l’intégration continue",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Tests reproductibles",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

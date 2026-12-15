## fundamentals.testing-quality.checkpoint.test-design.v1
- locale: fr
- revision: 3
- correct: A,B
- asset SHA: 20cf9e1b8e7f2d8004555edd27a899c2717da8e6d6237f0eff08de7f1dd0e941
- question SHA: 9195d47571d5a12f1836e4d40f894a1ef2160eee8a9e8d299d32f36bf9d2390b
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: test dataを変えても局所規則・境界・利用経路の目的を分離して設計する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.test-design.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Définir les entrées, les hypothèses et les valeurs attendues pour permettre la reproduction",
  "prompt": "Un développeur effectue un test de régression sur un calcul dont le taux d’imposition change selon la date d’effet. Sélectionnez deux combinaisons qui améliorent la reproductibilité.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "objectiveId": "test-design",
  "sectionId": "test-design",
  "application": "apply",
  "correct": [
    "A",
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Figer la date d’effet, le taux d’imposition, le montant et la valeur attendue",
      "explanation": "Vous pouvez le réexécuter dans les mêmes conditions."
    },
    {
      "id": "B",
      "text": "Figer le tableau de correspondance entre le taux d’imposition et la valeur attendue pour chaque date et heure",
      "explanation": "Vous pouvez reproduire les branches dépendantes de l’heure."
    },
    {
      "id": "C",
      "text": "Générer la valeur attendue à partir du résultat de l’exécution",
      "explanation": "Les erreurs ne peuvent pas être détectées."
    },
    {
      "id": "D",
      "text": "Ne pas enregistrer les entrées et les valeurs attendues en cas d’échec",
      "explanation": "Les informations nécessaires à la reproduction sont perdues."
    }
  ],
  "source": {
    "label": "Guide AWS sur l’intégration continue",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "Vous pouvez le réexécuter dans les mêmes conditions. Vous pouvez reproduire les branches dépendantes de l’heure.",
    "concept": "Entrées reproductibles"
  }
}
```

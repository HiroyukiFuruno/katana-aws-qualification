## fundamentals.testing-quality.checkpoint.failure-regression.v1
- locale: fr
- revision: 2
- correct: B
- asset SHA: 20cf9e1b8e7f2d8004555edd27a899c2717da8e6d6237f0eff08de7f1dd0e941
- question SHA: fd95b89a19a94975dae9e804f4b2e9a7e616aaf400926b2d6e806bdde72d9d54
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
- condition-change: 条件変更: 修正対象を変えても再発防止テストを追加し、同じ失敗を回帰検査する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.failure-regression.v1",
  "revision": 2,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Reproduire les échecs afin de pouvoir détecter le même défaut",
  "prompt": "Un développeur a confirmé en production un défaut qui produit un montant de facturation incorrect pour une valeur limite d’entrée. Après la correction, sélectionnez une procédure permettant de détecter la réapparition du même défaut.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "failure-regression",
  "sectionId": "failure-regression",
  "application": "integrate",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Supprimer les journaux et réécrire tout le code",
      "explanation": "Cela entraîne la perte des éléments de preuve et de la vérifiabilité."
    },
    {
      "id": "B",
      "text": "Figer l’entrée minimale et ajouter un test de régression après avoir corrigé la cause",
      "explanation": "Vous pouvez détecter la réapparition en reproduisant le problème, en le corrigeant, puis en le verrouillant avec un test de régression."
    },
    {
      "id": "C",
      "text": "Signaler que le problème est corrigé sans ajouter de test",
      "explanation": "La réapparition dans les mêmes conditions ne peut pas être détectée."
    },
    {
      "id": "D",
      "text": "Simuler toutes les limites externes",
      "explanation": "Cela masque les problèmes réels d’intégration."
    }
  ],
  "source": {
    "label": "Guide AWS sur l’intégration continue",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "Vous pouvez détecter la réapparition en reproduisant le problème, en le corrigeant, puis en le verrouillant avec un test de régression.",
    "concept": "Ordre de prévention des régressions"
  }
}
```

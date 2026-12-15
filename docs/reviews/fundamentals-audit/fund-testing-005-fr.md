## fund-testing-005
- locale: fr
- revision: 2
- correct: B
- asset SHA: 20cf9e1b8e7f2d8004555edd27a899c2717da8e6d6237f0eff08de7f1dd0e941
- question SHA: 6c54f386741a3239e18fda1a2899f18ab1e718f0056521bad3ecd51618f68dd5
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
- condition-change: 条件変更: テスト失敗時も結果を隠さず、品質ゲートと原因追跡可能なレポートを維持する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Enregistrer le montant TTC obtenu après l’exécution comme valeur attendue pour l’exécution suivante.",
      "explanation": "Si la valeur attendue est créée à partir du résultat réel, les défauts de calcul ne peuvent pas être détectés."
    },
    {
      "id": "B",
      "text": "Fixer à partir des spécifications la date et l’heure d’application, le taux d’imposition, le montant hors taxes et le montant TTC attendu.",
      "explanation": "Fixer à l’avance les entrées dépendant de l’heure et la valeur attendue permet de réexécuter le test dans les mêmes conditions."
    },
    {
      "id": "C",
      "text": "Intégrer le cas de la date et de l’heure limites aux valeurs normales et ne vérifier qu’un seul cas.",
      "explanation": "La limite à laquelle le taux d’imposition change doit être vérifiée comme un cas distinct."
    },
    {
      "id": "D",
      "text": "Ne pas enregistrer l’entrée ni le résultat réel en cas d’échec, mettre uniquement l’heure à jour et réexécuter.",
      "explanation": "Cela fait perdre les éléments de preuve nécessaires pour reproduire les conditions et rechercher la cause."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-005",
  "objectiveId": "test-design",
  "prompt": "Un développeur valide des calculs de commande qui incluent la date et l’heure du changement de taux d’imposition. Sélectionnez une méthode correcte pour rendre le test reproductible.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guide AWS sur l’intégration continue",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Tester une modification du taux d’imposition",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

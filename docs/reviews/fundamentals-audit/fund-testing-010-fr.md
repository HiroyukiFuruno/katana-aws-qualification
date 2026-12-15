## fund-testing-010
- locale: fr
- revision: 2
- correct: C
- asset SHA: 20cf9e1b8e7f2d8004555edd27a899c2717da8e6d6237f0eff08de7f1dd0e941
- question SHA: d0361b7dd8ac79ef170d8211716113b26b37bbbef39077b1373ea2787cfbda2c
- source URLs: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display sources: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html=>https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: test report保存先を変えても実行結果と失敗詳細を保持する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Ne pas enregistrer le journal de l’échec et simplement relancer tous les tests afin de trouver la cause.",
      "explanation": "Sans journaux ni conditions de reproduction, il devient plus difficile de cerner la cause."
    },
    {
      "id": "B",
      "text": "Faire en sorte que la réapparition du défaut pour la même entrée puisse être détectée uniquement par la mémoire humaine.",
      "explanation": "La détection d’une réapparition ne peut pas être laissée à la mémoire humaine."
    },
    {
      "id": "C",
      "text": "Ajouter aux tests obligatoires de la CI l’entrée et la valeur attendue qui ont confirmé la correction, afin de détecter automatiquement la réapparition dans les mêmes conditions.",
      "explanation": "Ajouter l’entrée qui a reproduit l’échec aux contrôles exécutés à chaque modification permet de détecter le défaut s’il réapparaît."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-testing-010",
  "objectiveId": "failure-regression",
  "prompt": "Un développeur a corrigé un défaut qui produisait un montant de facturation incorrect pour une entrée donnée. Sélectionnez un objectif du fait de conserver l’entrée minimale en échec et la valeur attendue comme test de régression.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "failure-regression",
  "selectionPolarity": "correct",
  "source": {
    "label": "Rapports de test dans AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Objectif des tests de régression",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

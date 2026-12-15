## fund-testing-007
- locale: fr
- revision: 2
- correct: B
- asset SHA: 20cf9e1b8e7f2d8004555edd27a899c2717da8e6d6237f0eff08de7f1dd0e941
- question SHA: 40b84519f4c92b40496bd2828085acfdd6f2ed98b9ed83cba381907e67baa1d2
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
- condition-change: 条件変更: report形式を変えてもCodeBuildでテスト結果を収集し可視化する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Ne déployez pas dans l’environnement suivant les modifications qui ne satisfont pas aux tests obligatoires et aux critères de réussite.",
      "explanation": "Il s’agit du rôle correct d’un quality gate."
    },
    {
      "id": "B",
      "text": "Faire passer le quality gate uniquement parce que les tests ont été exécutés, quels que soient leurs résultats.",
      "explanation": "C’est incorrect. La décision repose sur les résultats et les seuils des tests obligatoires, et non sur le fait qu’ils aient été exécutés."
    },
    {
      "id": "C",
      "text": "Un quality gate doit inclure la condition d’arrêt en cas d’échec et l’emplacement où la piste d’audit est conservée.",
      "explanation": "Il s’agit de la conception correcte pour reproduire l’arrêt et l’investigation."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-007",
  "objectiveId": "quality-gates",
  "prompt": "Le responsable de la mise en production décide de déployer ou non en production en fonction des résultats de l’environnement de validation. Sélectionnez une affirmation incorrecte concernant les quality gates.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Test reports in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Définir les quality gates",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

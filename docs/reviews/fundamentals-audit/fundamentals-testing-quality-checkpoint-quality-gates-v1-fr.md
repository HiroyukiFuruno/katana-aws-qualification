## fundamentals.testing-quality.checkpoint.quality-gates.v1
- locale: fr
- revision: 3
- correct: A,C
- asset SHA: 20cf9e1b8e7f2d8004555edd27a899c2717da8e6d6237f0eff08de7f1dd0e941
- question SHA: e1f3b7f8f8e67d1dcaf8f7ff290c0105083d9a979936f806f417fc6167cc1286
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: gate閾値を変えても失敗を無視せず、reportに基づき合否判定する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.quality-gates.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Utiliser les résultats des tests comme conditions pour passer à l’étape suivante",
  "prompt": "Un responsable des mises en production décide de déployer ou non en production à l’aide de portes de qualité comprenant des vérifications de types et des tests d’intégration obligatoires. Sélectionnez deux conditions d’arrêt.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "objectiveId": "quality-gates",
  "sectionId": "quality-gates",
  "application": "apply",
  "correct": [
    "A",
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Un test d’intégration obligatoire échoue",
      "explanation": "L’échec d’une vérification obligatoire est une condition d’arrêt."
    },
    {
      "id": "B",
      "text": "La formulation d’une description facultative est légèrement différente",
      "explanation": "Il ne s’agit pas d’une condition obligatoire explicitement définie."
    },
    {
      "id": "C",
      "text": "Une vérification de types obligatoire échoue et le rapport est enregistré",
      "explanation": "Arrêter après avoir confirmé l’échec et les éléments de preuve."
    },
    {
      "id": "D",
      "text": "Omettre l’identification de l’artefact parce que tous les tests ont réussi",
      "explanation": "La réussite des tests et l’identité de l’artefact sont deux conditions distinctes."
    }
  ],
  "source": {
    "label": "Rapports de tests dans AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "learning": {
    "reason": "L’échec d’une vérification obligatoire est une condition d’arrêt. Arrêter après avoir confirmé l’échec et les éléments de preuve.",
    "concept": "Portes de qualité obligatoires"
  }
}
```

## fund-cicd-010
- locale: fr
- revision: 4
- correct: B
- asset SHA: 51a18e3c135e966a42d93cbd26535994fea3b4c0b6579c0cce22cfbe16e11c0e
- question SHA: b8d89148eee10548d296ff00f87b02fba05ab3efc850f7561b5ff2a3e81ecf5c
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: pipeline構成を変えてもexecution履歴とstage状態を追跡する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "C’est un point d’arrêt qui permet de passer à l’étape suivante uniquement parce que le test a été exécuté, quel que soit le résultat.",
      "explanation": "Une quality gate évalue si le résultat respecte les conditions définies, et non pas seulement si le test a été exécuté."
    },
    {
      "id": "B",
      "text": "C’est un point d’arrêt qui empêche le déploiement vers l’environnement suivant des artefacts qui ne respectent pas les tests et les critères de réussite définis.",
      "explanation": "C’est le rôle correct d’une quality gate."
    },
    {
      "id": "C",
      "text": "C’est un mécanisme qui abaisse le seuil sur-le-champ lorsque les exigences ne sont pas respectées afin de tenir l’horaire prévu.",
      "explanation": "Abaisser les conditions sans justification lorsque les exigences ne sont pas respectées fait perdre son sens à la quality gate."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cicd-010",
  "objectiveId": "cicd-4",
  "prompt": "Le responsable de la mise en production décide, sur la base des résultats de l’environnement de test, s’il faut déployer en production. Sélectionnez une description correcte d’une quality gate.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "Étapes AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "Conditions d’arrêt de la quality gate",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

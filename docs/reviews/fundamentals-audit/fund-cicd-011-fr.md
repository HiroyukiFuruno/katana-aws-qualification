## fund-cicd-011
- locale: fr
- revision: 4
- correct: A
- asset SHA: 51a18e3c135e966a42d93cbd26535994fea3b4c0b6579c0cce22cfbe16e11c0e
- question SHA: dfec85a4f4c49fe392d66b3870c61e40fd4b808a6f86baa55240215785a1d781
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
- condition-change: 条件変更: retry/rollbackを変えても失敗を隠さずpipeline stateを記録する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Donner la priorité à l’horaire prévu, déployer en production, puis rechercher la cause ultérieurement.",
      "explanation": "C’est incorrect. Lorsque la quality gate n’est pas respectée, il faut arrêter le déploiement vers l’environnement suivant afin de ne pas étendre l’impact."
    },
    {
      "id": "B",
      "text": "Arrêter le déploiement vers l’environnement suivant, conserver la version saine et rechercher la cause de l’échec.",
      "explanation": "Lorsque les critères ne sont pas respectés, ne pas passer aux étapes suivantes et conserver la version saine ainsi que les preuves des tests."
    },
    {
      "id": "C",
      "text": "Conserver les conditions définies sans les modifier et réexécuter les mêmes tests après la correction.",
      "explanation": "La bonne réponse consiste à corriger la cause, puis à effectuer la vérification selon les mêmes conditions de la quality gate."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cicd-011",
  "objectiveId": "cicd-4",
  "prompt": "Un test obligatoire a échoué dans l’environnement de test et le taux d’erreur a également dépassé le seuil de la quality gate. Sélectionnez l’action incorrecte du responsable de la mise en production.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Étapes AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "Lorsque l’environnement de test ne respecte pas les critères de réussite",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

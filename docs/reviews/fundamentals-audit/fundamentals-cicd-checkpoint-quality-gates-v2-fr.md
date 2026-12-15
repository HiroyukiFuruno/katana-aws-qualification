## fundamentals.cicd.checkpoint.quality-gates.v2
- locale: fr
- revision: 2
- correct: A
- asset SHA: 51a18e3c135e966a42d93cbd26535994fea3b4c0b6579c0cce22cfbe16e11c0e
- question SHA: be36473c37100333f01cb09fb9443686975e9aee5bde336bb924c491d16fb42b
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: gate条件を変えても失敗を無視せずpipelineを停止/記録する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.quality-gates.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Définir les conditions pour passer à l’étape suivante",
  "prompt": "Le responsable de la mise en production a confirmé que les tests obligatoires dans l’environnement de validation n’atteignaient pas les critères de réussite. Sélectionnez une action à effectuer ensuite.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-4",
  "sectionId": "quality-gates",
  "application": "judgment",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Arrêter le déploiement vers l’environnement suivant, conserver la version saine et rechercher la cause.",
      "explanation": "Un quality gate est une condition d’arrêt qui empêche les artefacts ne respectant pas les exigences de passer aux étapes ultérieures."
    },
    {
      "id": "B",
      "text": "Continuer le déploiement en production parce que l’heure prévue est arrivée.",
      "explanation": "Cela ignore les conditions non respectées."
    },
    {
      "id": "C",
      "text": "Abaisser les critères sans conserver de piste d’audit.",
      "explanation": "Ce n’est pas une opération reproductible."
    }
  ],
  "source": {
    "label": "AWS CodePipeline stages",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "learning": {
    "reason": "Si le quality gate n’est pas respecté, arrêtez-vous et recherchez la cause.",
    "concept": "Quality gates"
  }
}
```

## fundamentals.cicd.checkpoint.artifacts-promotion.v2
- locale: fr
- revision: 2
- correct: C
- asset SHA: 51a18e3c135e966a42d93cbd26535994fea3b4c0b6579c0cce22cfbe16e11c0e
- question SHA: bae79ef3c842489b959745928d1a02e3d97f87a4128906d611a87b95df66fcac
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: artifactを変えても同じ検証済み成果物をpromotionする。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.artifacts-promotion.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Livrer directement en production les artefacts validés",
  "prompt": "Le responsable de la mise en production déploie en production l’artefact de distribution d’une API de commandes qui a réussi les tests dans l’environnement de validation. Sélectionnez une méthode pour utiliser l’artefact validé en production.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-3",
  "sectionId": "artifacts-promotion",
  "application": "recall",
  "correct": [
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Reconstruire en production",
      "explanation": "Cela peut créer des différences par rapport à l’artefact testé."
    },
    {
      "id": "B",
      "text": "Référencer uniquement le tag « latest »",
      "explanation": "Il est impossible de figer l’artefact réellement utilisé."
    },
    {
      "id": "C",
      "text": "Distribuer vers l’environnement suivant l’artefact ayant le même condensat ou la même version",
      "explanation": "L’artefact testé et l’artefact distribué peuvent ainsi être identiques."
    }
  ],
  "source": {
    "label": "Artefacts AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "learning": {
    "reason": "Promouvoir le même artefact entre les environnements.",
    "concept": "Promotion"
  }
}
```

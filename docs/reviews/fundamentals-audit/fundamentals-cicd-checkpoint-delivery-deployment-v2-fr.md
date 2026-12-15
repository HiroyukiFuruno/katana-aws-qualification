## fundamentals.cicd.checkpoint.delivery-deployment.v2
- locale: fr
- revision: 2
- correct: B
- asset SHA: 51a18e3c135e966a42d93cbd26535994fea3b4c0b6579c0cce22cfbe16e11c0e
- question SHA: 4198c16efd829e0f14e12b645717a30a90945832a143c72618572a9b8e104795
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: target環境を変えても承認後のみdeploymentへ進める。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.delivery-deployment.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Distinguer la livraison continue du déploiement continu",
  "prompt": "L’équipe d’exploitation maintient les modifications testées dans un état permettant de les publier à tout moment et ne les applique en production qu’après approbation de la personne responsable. Sélectionnez une option correspondant à cette politique.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-2",
  "sectionId": "delivery-deployment",
  "application": "recall",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Déploiement continu",
      "explanation": "Cette méthode distribue automatiquement les modifications jusqu’à la production sans approbation humaine."
    },
    {
      "id": "B",
      "text": "Livraison continue",
      "explanation": "Elle maintient les modifications dans un état permettant de les publier à tout moment."
    },
    {
      "id": "C",
      "text": "Rebuild manuel",
      "explanation": "Il ne s’agit pas d’une définition d’un état prêt à être distribué."
    }
  ],
  "source": {
    "label": "Approbations AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "learning": {
    "reason": "delivery désigne un état prêt à être publié.",
    "concept": "Livraison continue"
  }
}
```

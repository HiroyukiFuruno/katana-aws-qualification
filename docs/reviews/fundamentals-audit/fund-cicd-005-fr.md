## fund-cicd-005
- locale: fr
- revision: 4
- correct: B
- asset SHA: 51a18e3c135e966a42d93cbd26535994fea3b4c0b6579c0cce22cfbe16e11c0e
- question SHA: 62f10d18f139152ec11a89246a3d29a6802198b5d622baebf89ba06f17a43ba2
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: change scopeを変えてもapproval通知と判断記録を保持する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Rendre les tests automatisés inutiles et poursuivre en se fondant uniquement sur l’impression de la personne qui approuve.",
      "explanation": "L’approbation manuelle ne remplace pas les tests automatisés."
    },
    {
      "id": "B",
      "text": "Vérifier l’impact de la modification, la fenêtre de changement et le plan de supervision avant de décider de poursuivre.",
      "explanation": "L’approbation manuelle peut servir de point de décision responsable avant le déploiement."
    },
    {
      "id": "C",
      "text": "Reconstruire un artefact spécifique à la production après l’approbation.",
      "explanation": "Ce n’est pas l’objectif de l’approbation, car cela crée une différence par rapport à l’artefact testé."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cicd-005",
  "objectiveId": "cicd-2",
  "prompt": "Le responsable de la mise en production déploie une application Web testée depuis l’environnement de validation vers la production. Choisissez une utilisation appropriée de l’approbation manuelle.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "correct",
  "source": {
    "label": "Approbations AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "title": "Approbation avant la production",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

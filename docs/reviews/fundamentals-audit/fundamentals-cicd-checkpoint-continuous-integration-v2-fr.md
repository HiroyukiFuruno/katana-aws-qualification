## fundamentals.cicd.checkpoint.continuous-integration.v2
- locale: fr
- revision: 2
- correct: A
- asset SHA: 51a18e3c135e966a42d93cbd26535994fea3b4c0b6579c0cce22cfbe16e11c0e
- question SHA: 902cac64c347c4705229e55ebeb33c529f54286ef1a3916f0e83314ab467c18a
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: source変更頻度を変えても統合後の自動build/testを継続する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.continuous-integration.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Intégrer de petites modifications et tester immédiatement",
  "prompt": "Juste après l’enregistrement d’une modification par l’équipe de développement, les tests automatisés de l’API de commande échouent. Sélectionnez une action à effectuer dans le cadre de l’intégration continue.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-1",
  "sectionId": "continuous-integration",
  "application": "recall",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Arrêter la distribution vers l’environnement suivant et réexécuter les mêmes tests après la correction",
      "explanation": "Arrêter rapidement l’échec et valider la correction."
    },
    {
      "id": "B",
      "text": "Ignorer l’échec et distribuer en production",
      "explanation": "Cela va à l’encontre de l’objectif de l’intégration continue."
    },
    {
      "id": "C",
      "text": "Supprimer les tests",
      "explanation": "Les défauts ne pourront plus être détectés."
    }
  ],
  "source": {
    "label": "Concepts d’AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "learning": {
    "reason": "Un échec de l’intégration continue arrête les étapes suivantes.",
    "concept": "CI"
  }
}
```

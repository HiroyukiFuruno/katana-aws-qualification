## fund-cicd-003
- locale: fr
- revision: 4
- correct: B,D
- asset SHA: 51a18e3c135e966a42d93cbd26535994fea3b4c0b6579c0cce22cfbe16e11c0e
- question SHA: bdc4e428a4bb622609f87b0f04754752b0358dfdf0fb191a89c587094ec0b6cc
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html|https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_dev_integ_test_val_chg.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: approvalやrollback条件を変えてもproduction promotion前の品質/承認境界を維持する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Comme la CI a réussi, déployer en production sans vérifier le plan de supervision ni le prochain contrôle qualité.",
      "explanation": "La réussite de la CI ne garantit pas à elle seule la sécurité en production ; il faut évaluer les conditions du déploiement suivant."
    },
    {
      "id": "B",
      "text": "Évaluer le prochain contrôle qualité et les conditions de déploiement pour la solution candidate ayant passé les contrôles définis.",
      "explanation": "Les résultats de CI constituent les éléments de preuve des tests utilisés pour les décisions en aval."
    },
    {
      "id": "C",
      "text": "Jeter les résultats des tests et reconstruire manuellement depuis le même code source pour la production.",
      "explanation": "Cela rompt la correspondance avec les résultats des tests et peut modifier l’artefact déployé."
    },
    {
      "id": "D",
      "text": "Ne pas faire avancer les contrôles ayant échoué ; examiner les journaux et les modifications, corriger le problème, puis relancer les contrôles.",
      "explanation": "Cela permet d’arrêter rapidement les échecs et de vérifier la correction avec les mêmes contrôles."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cicd-003",
  "objectiveId": "cicd-1",
  "prompt": "Le responsable de la mise en production utilise les résultats de CI de l’API de commandes pour décider de la déployer dans l’environnement suivant. Choisissez deux actions appropriées.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "correct",
  "source": {
    "label": "Concepts d’AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Utilisation des résultats de CI",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

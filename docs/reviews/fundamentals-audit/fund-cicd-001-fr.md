## fund-cicd-001
- locale: fr
- revision: 4
- correct: A
- asset SHA: 51a18e3c135e966a42d93cbd26535994fea3b4c0b6579c0cce22cfbe16e11c0e
- question SHA: 646b35b64bb754a7a43754bdaf3056fb73fd2d7f4bc5e4b62c65103eefba6a0c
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
- condition-change: 条件変更: source/build/test actionを変えてもpipeline stageの順序と自動実行責務を分ける。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Intégrer les commits et exécuter automatiquement les builds et les tests afin d’examiner rapidement les modifications.",
      "explanation": "La CI utilise les commits comme point de départ pour effectuer les builds et les tests, et détecte les échecs à un stade précoce."
    },
    {
      "id": "B",
      "text": "Si la CI réussit, la sécurité de la production est garantie sans condition.",
      "explanation": "La réussite de la CI signifie que les vérifications définies ont réussi ; elle ne garantit pas l’absence de tous les risques en production."
    },
    {
      "id": "C",
      "text": "Vérifier uniquement que le build réussit et exécuter les tests après le déploiement en production.",
      "explanation": "La CI exige d’exécuter les builds et les tests afin de ne pas transmettre les échecs aux étapes suivantes."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cicd-001",
  "objectiveId": "cicd-1",
  "prompt": "L’équipe de développement souhaite examiner rapidement les modifications juste après avoir reçu un commit de l’API de commandes. Choisissez une description correcte de l’intégration continue (CI).",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "correct",
  "source": {
    "label": "Concepts d’AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Le rôle de l’intégration continue",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

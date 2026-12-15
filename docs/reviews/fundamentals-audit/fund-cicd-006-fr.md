## fund-cicd-006
- locale: fr
- revision: 4
- correct: A,D
- asset SHA: 51a18e3c135e966a42d93cbd26535994fea3b4c0b6579c0cce22cfbe16e11c0e
- question SHA: 7e13d52e6e8cc62f7d1150d385691f7e2d3e7bf15f7053b04207e74db481593d
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html|https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html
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
- condition-change: 条件変更: pipeline actionを変えても各stageの入力/出力と失敗停止を検証する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Cette méthode est le déploiement continu : elle déploie automatiquement les modifications qui ont franchi les quality gates définis.",
      "explanation": "Une méthode qui déploie automatiquement jusqu’en production sans approbation humaine est le déploiement continu."
    },
    {
      "id": "B",
      "text": "Comme il s’agit de livraison continue, le déploiement jusqu’en production est toujours automatique et ne nécessite aucune approbation humaine.",
      "explanation": "La livraison signifie que la version est dans un état prêt à être publiée ; elle n’implique pas nécessairement un déploiement automatique en production."
    },
    {
      "id": "C",
      "text": "Puisque le déploiement automatique a été choisi, passez à l’étape suivante sans enregistrer les échecs du quality gate.",
      "explanation": "Même avec un déploiement automatique, il faut arrêter l’étape suivante lorsque le quality gate n’est pas respecté."
    },
    {
      "id": "D",
      "text": "Vérifiez à l’aide de l’identifiant que l’artefact déployé en production est le même que celui testé dans l’environnement de validation.",
      "explanation": "Quelle que soit la méthode de déploiement, l’artefact testé et l’artefact déployé peuvent être suivis."
    },
    {
      "id": "E",
      "text": "Reconstruisez un artefact destiné à la production pour chaque différence d’environnement, puis déployez-le automatiquement.",
      "explanation": "Une reconstruction crée une différence par rapport à l’artefact testé."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-006",
  "objectiveId": "cicd-2",
  "prompt": "L’équipe chargée des paiements déploie automatiquement des artefacts testés jusqu’en production, sans approbation humaine. Sélectionnez deux actions correctes conformément au texte.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline concepts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Choix d’une méthode de déploiement",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

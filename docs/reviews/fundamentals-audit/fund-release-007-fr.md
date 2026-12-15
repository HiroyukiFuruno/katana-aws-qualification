## fund-release-007
- locale: fr
- revision: 2
- correct: A
- asset SHA: 5c4cfd39d05e0a9b4bb87e50b1f703177ecb38a892fe7032913e4ee3f453712e
- question SHA: 77e220bcf3c14e5633a7737895b6af9f25116827b79c897849ae23143018f24c
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "Redéployer l’application antérieure à la défaillance",
      "explanation": "Cette opération rétablit la configuration d’exécution précédente."
    },
    {
      "id": "B",
      "text": "Déployer des correctifs tout en conservant la version actuelle",
      "explanation": "Il s’agit d’une méthode pour publier une version corrigée, et non d’une opération de retour à la version précédente."
    },
    {
      "id": "C",
      "text": "Supprimer les journaux d’erreurs",
      "explanation": "La version de l’application ne change pas et la défaillance n’est pas résolue."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-007",
  "objectiveId": "release-3",
  "prompt": "La version mise à jour de l’API d’inventaire a provoqué une défaillance. Il a été confirmé que les données actuelles peuvent être lues avec la version précédente. Sélectionnez une opération correspondant à un rollback.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "Rollback et redéploiement avec AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "Signification du rollback",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

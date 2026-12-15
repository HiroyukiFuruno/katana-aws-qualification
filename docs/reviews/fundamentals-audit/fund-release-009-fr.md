## fund-release-009
- locale: fr
- revision: 2
- correct: A,D
- asset SHA: 5c4cfd39d05e0a9b4bb87e50b1f703177ecb38a892fe7032913e4ee3f453712e
- question SHA: 72f1db8052c61afa8f8477593c8b3bd6a8c6c72943b440f91c890b6447566a35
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
      "text": "Vérifier que la création et la consultation de commandes réelles réussissent",
      "explanation": "Cela confirme que les opérations nécessaires à l’activité ont été rétablies."
    },
    {
      "id": "B",
      "text": "Conclure à la récupération simplement parce que l’opération de basculement est terminée",
      "explanation": "Il est nécessaire de vérifier séparément que le traitement a effectivement été rétabli."
    },
    {
      "id": "C",
      "text": "Supprimer toutes les commandes passées pendant la défaillance",
      "explanation": "Supprimer des commandes sans déterminer si elles sont non traitées ou en double peut entraîner la perte de commandes valides."
    },
    {
      "id": "D",
      "text": "Distinguer les commandes enregistrées pendant la défaillance des commandes à retraiter",
      "explanation": "Cela permet de confirmer l’étendue de l’impact du rollback du déploiement sur les données."
    },
    {
      "id": "E",
      "text": "Ne pas vérifier les métriques de surveillance puisque la version précédente a été rétablie",
      "explanation": "Même la version précédente peut ne pas fonctionner correctement dans l’environnement actuel."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-009",
  "objectiveId": "release-3",
  "prompt": "L’API des commandes, qui présentait une anomalie dans le calcul des frais, a fait l’objet d’un rollback vers la version précédente. Sélectionnez deux procédures que l’équipe d’exploitation doit utiliser pour confirmer que l’impact sur les utilisateurs est résolu.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "Rollback et redéploiement avec AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "Vérifier le service après un rollback",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

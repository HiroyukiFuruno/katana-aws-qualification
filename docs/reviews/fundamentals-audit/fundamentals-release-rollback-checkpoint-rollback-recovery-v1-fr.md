## fundamentals.release-rollback.checkpoint.rollback-recovery.v1
- locale: fr
- revision: 2
- correct: A
- asset SHA: 5c4cfd39d05e0a9b4bb87e50b1f703177ecb38a892fe7032913e4ee3f453712e
- question SHA: c550efb17efb8f84246c92eeee22aeaa17e36ad1966ab11d147ea8a78a5e2ba6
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.rollback-recovery.v1",
  "sectionId": "rollback-recovery",
  "objectiveId": "release-3",
  "prompt": "La version mise à jour de l’API de commandes présente un défaut. Le format des données et les dépendances n’ont pas changé, et la version précédente est toujours en fonctionnement. Choisissez l’action qui rétablira le plus rapidement le traitement des utilisateurs.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Exécuter la procédure de retour à la version précédente et vérifier le traitement réel des commandes",
      "explanation": "La compatibilité ayant été vérifiée, le basculement vers la version précédente est possible."
    },
    {
      "id": "B",
      "text": "Continuer à basculer vers la version mise à jour jusqu’à la fin de l’enquête",
      "explanation": "Cette action est inappropriée, car elle étend l’impact de l’incident."
    },
    {
      "id": "C",
      "text": "Réécrire toutes les commandes par précaution",
      "explanation": "Rien n’indique qu’il soit nécessaire de réécrire les données."
    },
    {
      "id": "D",
      "text": "Arrêter uniquement les notifications de surveillance",
      "explanation": "Arrêter les notifications ne rétablit pas le traitement des utilisateurs."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Rollback et redéploiement dans AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "Choisir le retour à la version précédente et l’application de la version corrigée",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "La compatibilité ayant été vérifiée, le basculement vers la version précédente est possible.",
    "concept": "Vérifiez la compatibilité avec les données et les dépendances avant d’appliquer la version précédente."
  }
}
```

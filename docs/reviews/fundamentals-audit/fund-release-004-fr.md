## fund-release-004
- locale: fr
- revision: 3
- correct: A,C
- asset SHA: 5c4cfd39d05e0a9b4bb87e50b1f703177ecb38a892fe7032913e4ee3f453712e
- question SHA: 7905e3a9c7d9bbba781471733ed2cbd176c8c3de8586add69b2f45861d0abbc2
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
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
      "text": "La durée d’observation et les seuils de taux d’erreur ou de temps de réponse pour arrêter l’extension du déploiement",
      "explanation": "Cela permet de convenir à l’avance de la manière d’évaluer les métriques."
    },
    {
      "id": "B",
      "text": "Une politique consistant à déployer entièrement la version mise à jour à l’heure prévue, même si des anomalies apparaissent",
      "explanation": "Il faut respecter les conditions de sécurité définies plutôt que de privilégier l’heure de mise en production."
    },
    {
      "id": "C",
      "text": "Les opérations et les métriques à comparer entre la version mise à jour et la version précédente",
      "explanation": "Cela permet de voir les différences pour une même opération et réduit le risque de ne pas détecter les échecs de la version mise à jour en ne regardant que les moyennes globales."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-release-004",
  "objectiveId": "release-2",
  "prompt": "La personne responsable de la Search API déploie une version mise à jour sur une partie des requêtes de production. Pour détecter rapidement les anomalies causées par la version mise à jour, sélectionnez deux éléments à définir avant la mise en production.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "correct",
  "source": {
    "label": "Configuration des alarmes et du rollback d’AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "Conditions d’arrêt à définir avant la mise en production",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

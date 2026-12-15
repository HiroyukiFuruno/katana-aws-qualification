## fund-release-006
- locale: fr
- revision: 2
- correct: B,E
- asset SHA: 5c4cfd39d05e0a9b4bb87e50b1f703177ecb38a892fe7032913e4ee3f453712e
- question SHA: 2481c9b6a73ab7c685ecd78788e163b11e7b9323ae75ab7ecada60ad53b98ed2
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
      "text": "Vérifier séparément les taux de réussite de l’enregistrement des livraisons pour les versions mise à jour et précédente",
      "explanation": "Cela permet de détecter les échecs de traitement qui affectent les utilisateurs."
    },
    {
      "id": "B",
      "text": "Conclure qu’il n’y a aucune anomalie puisque la moyenne globale est stable",
      "explanation": "Les échecs limités à une partie ne peuvent pas être détectés à partir de la moyenne globale."
    },
    {
      "id": "C",
      "text": "Arrêter le basculement vers la version mise à jour si les échecs remplissent les conditions d’arrêt",
      "explanation": "Cela permet d’étudier la cause sans étendre l’ampleur de l’impact."
    },
    {
      "id": "D",
      "text": "Demander à la personne responsable de vérifier la procédure de récupération et l’heure à laquelle l’anomalie a commencé",
      "explanation": "Cela aide à prendre les décisions de récupération et à mener l’enquête ultérieure."
    },
    {
      "id": "E",
      "text": "Exclure les opérations ayant échoué et poursuivre la mise en production jusqu’au retour du taux de réussite",
      "explanation": "Exclure les échecs de l’agrégation masque leur impact sur les utilisateurs."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-006",
  "objectiveId": "release-2",
  "prompt": "La version mise à jour de la Delivery API traite une partie du trafic de production. Le temps de réponse moyen global de l’API reste stable, mais les échecs d’enregistrement des livraisons ont augmenté uniquement avec la version mise à jour. Dans cette situation, sélectionnez deux décisions incorrectes.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Configuration des alarmes et du rollback d’AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "Échecs masqués par la moyenne globale",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

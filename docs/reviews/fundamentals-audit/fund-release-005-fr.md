## fund-release-005
- locale: fr
- revision: 3
- correct: B,C
- asset SHA: 5c4cfd39d05e0a9b4bb87e50b1f703177ecb38a892fe7032913e4ee3f453712e
- question SHA: b64a44eb925de4da8afec97910179af15b2b1538b89272501aec55b77b255630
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
      "text": "Ne pas élargir le déploiement, vérifier les journaux et le circuit de mesure, puis mesurer à nouveau le taux de finalisation de la nouvelle version.",
      "explanation": "Une fois la mesure rétablie, il sera possible de déterminer si la condition d'élargissement progressif est remplie."
    },
    {
      "id": "B",
      "text": "Puisque le taux de finalisation de la nouvelle version n'est pas enregistré, considérer qu'il n'est pas inférieur au seuil.",
      "explanation": "Sans valeur mesurée, il est impossible de la comparer au seuil."
    },
    {
      "id": "C",
      "text": "Si le taux de finalisation global est au moins égal au seuil, considérer que celui de la nouvelle version l'est aussi et basculer le reste du trafic.",
      "explanation": "La nouvelle version ne traite que 5 % des requêtes ; ses échecs peuvent être masqués par les succès de l'ancienne version."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-release-005",
  "objectiveId": "release-2",
  "prompt": "Le responsable de la mise à jour de l'API de commandes a envoyé 5 % des requêtes de production vers la nouvelle version. Les journaux confirment que la nouvelle version traite des requêtes, mais son taux de finalisation des commandes ne peut pas être mesuré. Pour élargir le déploiement, la condition est que le taux de finalisation des commandes de la nouvelle version soit au moins égal au seuil défini à l'avance. Quelles sont les deux décisions incorrectes ?",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Configuration des alarmes et du rollback d’AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "Lorsque les données de surveillance sont insuffisantes",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

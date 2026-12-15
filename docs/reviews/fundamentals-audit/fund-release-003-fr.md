## fund-release-003
- locale: fr
- revision: 2
- correct: A,D
- asset SHA: 5c4cfd39d05e0a9b4bb87e50b1f703177ecb38a892fe7032913e4ee3f453712e
- question SHA: 6cf28701de35e021f11f847f2ecb47b14430f72262764cd1dbf0ab8bae39a8af
- source URLs: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- AWS URL: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- display URL: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- display sources: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html=>https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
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
      "text": "Déterminer le pourcentage de requêtes à envoyer en premier vers la version mise à jour",
      "explanation": "Il s’agit d’une condition pour choisir une méthode permettant de limiter l’impact."
    },
    {
      "id": "B",
      "text": "Ne pas vérifier la compatibilité même si les versions précédente et mise à jour utilisent les mêmes données",
      "explanation": "La compatibilité des données partagées est nécessaire quelle que soit la méthode."
    },
    {
      "id": "C",
      "text": "Même sans surveillance, basculer tous les utilisateurs en une seule fois",
      "explanation": "La détection des anomalies et la limitation de leur impact deviennent plus difficiles."
    },
    {
      "id": "D",
      "text": "Vérifier la capacité nécessaire pour exécuter les environnements en parallèle et la procédure de retour arrière",
      "explanation": "Cela permet d’évaluer la faisabilité d’une méthode qui bascule entre les environnements."
    },
    {
      "id": "E",
      "text": "Supposer que le choix d’une méthode permet la récupération automatique après toute défaillance",
      "explanation": "Les problèmes liés aux données ou aux dépendances externes doivent être vérifiés séparément."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-003",
  "objectiveId": "release-1",
  "prompt": "L’équipe chargée de l’exploitation d’une API de réservation peut utiliser une capacité supplémentaire temporaire, mais souhaite limiter l’impact sur les utilisateurs en cas de comportement anormal d’une nouvelle fonctionnalité. Sélectionnez deux actions à effectuer lors du choix d’une méthode.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "correct",
  "source": {
    "label": "Contrôleurs et stratégies de déploiement Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "Choisir une méthode de déploiement en fonction des exigences",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

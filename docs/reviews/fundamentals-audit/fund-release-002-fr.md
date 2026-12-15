## fund-release-002
- locale: fr
- revision: 2
- correct: C
- asset SHA: 5c4cfd39d05e0a9b4bb87e50b1f703177ecb38a892fe7032913e4ee3f453712e
- question SHA: eb9884c20bb81b38fabe13c28be1a0ab450647998b0e29751f7856185bca3520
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
      "text": "Vous pouvez valider le nouvel environnement avant de basculer les utilisateurs",
      "explanation": "Vous pouvez préparer le nouvel environnement tout en maintenant l’environnement actuel en cours d’exécution."
    },
    {
      "id": "B",
      "text": "Vérifier la capacité des deux environnements exécutés simultanément",
      "explanation": "Une capacité suffisante est nécessaire pour exécuter temporairement les deux environnements."
    },
    {
      "id": "C",
      "text": "Le retour des utilisateurs rétablit automatiquement les modifications apportées aux données partagées",
      "explanation": "Le basculement du trafic vers l’environnement précédent ne modifie pas les données."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-release-002",
  "objectiveId": "release-1",
  "prompt": "L’opérateur d’une API de réservation exécute l’environnement actuel et l’environnement mis à jour en parallèle, puis bascule le trafic des utilisateurs vers l’environnement mis à jour après validation. Sélectionnez une description incorrecte du déploiement blue/green.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Contrôleurs et stratégies de déploiement Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "Basculement entre deux environnements",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

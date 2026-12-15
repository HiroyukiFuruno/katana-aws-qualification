## fund-release-001
- locale: fr
- revision: 2
- correct: A
- asset SHA: 5c4cfd39d05e0a9b4bb87e50b1f703177ecb38a892fe7032913e4ee3f453712e
- question SHA: 4e6714db3c1409fab7d02cf48e0c17596bf1f85213c8d766944501fbe5e85f50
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
      "text": "Dans le cadre d’un déploiement canary, traiter les requêtes restantes avec la version actuellement en cours d’exécution",
      "explanation": "Vous pouvez vérifier les résultats de la version mise à jour tout en limitant le périmètre initial du déploiement."
    },
    {
      "id": "B",
      "text": "Arrêter toutes les instances de la version actuellement en cours d’exécution avant de déployer la version mise à jour",
      "explanation": "Si vous arrêtez la version actuellement en cours d’exécution, les requêtes restantes ne peuvent pas être traitées."
    },
    {
      "id": "C",
      "text": "Lors d’une mise à jour progressive, toujours remplacer toutes les tâches simultanément",
      "explanation": "Lors d’une mise à jour progressive, les tâches sont remplacées successivement."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-001",
  "objectiveId": "release-1",
  "prompt": "La personne chargée de mettre à jour une API de paiement envoie d’abord une partie des requêtes de production vers la version mise à jour, puis en vérifie les résultats. Sélectionnez une description correcte de cette méthode.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "correct",
  "source": {
    "label": "Contrôleurs et stratégies de déploiement Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "Méthode de déploiement auprès d’une petite partie du trafic",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

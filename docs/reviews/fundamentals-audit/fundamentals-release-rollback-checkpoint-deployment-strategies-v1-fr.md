## fundamentals.release-rollback.checkpoint.deployment-strategies.v1
- locale: fr
- revision: 2
- correct: C
- asset SHA: 5c4cfd39d05e0a9b4bb87e50b1f703177ecb38a892fe7032913e4ee3f453712e
- question SHA: 508b4d10b03db94b3c9c491f387e8bfd44c907f4ab32620c276992087a8b4e21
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.deployment-strategies.v1",
  "sectionId": "deployment-strategies",
  "objectiveId": "release-1",
  "prompt": "L’équipe d’exploitation de l’API de commandes souhaite vérifier la version mise à jour avec seulement 5 % des requêtes de production avant de basculer l’ensemble du trafic. Choisissez une méthode qui répond directement à cette exigence.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Remplacement groupé des tâches",
      "explanation": "Un remplacement effectué en une seule fois ne permet pas de limiter l’impact aux 5 % initiaux."
    },
    {
      "id": "B",
      "text": "Basculement simultané de toutes les requêtes",
      "explanation": "Il n’y a pas le temps de valider le trafic réel sur une partie des requêtes."
    },
    {
      "id": "C",
      "text": "Déploiement canari",
      "explanation": "Cette méthode envoie d’abord seulement une partie des requêtes vers la version mise à jour."
    },
    {
      "id": "D",
      "text": "Sauvegarde de la base de données",
      "explanation": "Une sauvegarde prépare la restauration ; elle ne répartit pas le trafic."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "Contrôleurs et stratégies de déploiement d’Amazon ECS",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "Choisir l’étendue du trafic et la méthode de basculement",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "Cette méthode envoie d’abord seulement une partie des requêtes vers la version mise à jour.",
    "concept": "Distinguez le remplacement des tâches du basculement de la destination du trafic des utilisateurs."
  }
}
```

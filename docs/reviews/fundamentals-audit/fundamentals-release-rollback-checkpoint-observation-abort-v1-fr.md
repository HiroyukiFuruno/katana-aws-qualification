## fundamentals.release-rollback.checkpoint.observation-abort.v1
- locale: fr
- revision: 4
- correct: D
- asset SHA: 5c4cfd39d05e0a9b4bb87e50b1f703177ecb38a892fe7032913e4ee3f453712e
- question SHA: 007626a690eb477d9f8dadbb65685bf39b8da87e547e681e35d02ed471c1c9d2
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.observation-abort.v1",
  "sectionId": "observation-abort",
  "objectiveId": "release-2",
  "prompt": "Avant le déploiement canary, le responsable de l'exploitation de l'API de commandes a décidé d'arrêter le déploiement et de revenir à la version précédente si le taux de finalisation des commandes de la nouvelle version passait sous le seuil. Après observation du nombre de cas nécessaire à la décision, la nouvelle version qui traite 5 % de la production présente un taux inférieur au seuil. Quelle est la première action à effectuer ?",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Étendre à tout le trafic les requêtes envoyées vers la nouvelle version.",
      "explanation": "La condition d'arrêt étant remplie, cela augmenterait le nombre d'utilisateurs confrontés au même problème."
    },
    {
      "id": "B",
      "text": "Arrêter la surveillance du taux de finalisation et poursuivre le déploiement.",
      "explanation": "Désactiver la surveillance ne corrige pas la dégradation du taux de finalisation."
    },
    {
      "id": "C",
      "text": "Arrêter l'ancienne version et basculer entièrement vers la nouvelle.",
      "explanation": "Le chemin de traitement permettant de revenir à l'ancienne version serait perdu."
    },
    {
      "id": "D",
      "text": "Arrêter l'élargissement du déploiement et rediriger les requêtes vers l'ancienne version selon la procédure convenue à l'avance.",
      "explanation": "La condition définie à l'avance est remplie, ce qui permet d'empêcher l'extension de l'impact."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "Configuration des alarmes et du rollback dans AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 4,
  "title": "Définir les conditions d’extension du périmètre de publication et d’interruption",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "Les conditions d’interruption étant remplies, la récupération peut commencer sans étendre l’impact.",
    "concept": "Définissez avant la publication les éléments à surveiller, la durée d’observation et les conditions d’interruption."
  }
}
```

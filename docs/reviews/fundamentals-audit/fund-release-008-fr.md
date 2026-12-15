## fund-release-008
- locale: fr
- revision: 3
- correct: C
- asset SHA: 5c4cfd39d05e0a9b4bb87e50b1f703177ecb38a892fe7032913e4ee3f453712e
- question SHA: ebcfb64269a4b5bc3e3abced738caf65e9426896cc6b944766dedfddd277c8b3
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
      "text": "Identifier les réservations enregistrées par la nouvelle version et vérifier quelles consultations des utilisateurs sont concernées.",
      "explanation": "Les données déjà écrites doivent aussi être traitées ; il faut donc examiner l'étendue de l'impact."
    },
    {
      "id": "B",
      "text": "Préparer une version corrigée capable de lire le nouveau format et vérifier qu'elle peut consulter les réservations existantes et celles enregistrées par la nouvelle version.",
      "explanation": "Cela permet de vérifier une restauration qui conserve les anciennes et les nouvelles données."
    },
    {
      "id": "C",
      "text": "Considérer que rediriger le trafic vers l'ancienne version convertira automatiquement les données de réservation déjà enregistrées vers l'ancien format.",
      "explanation": "Changer la destination des requêtes ne modifie pas les données déjà enregistrées."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-release-008",
  "objectiveId": "release-3",
  "prompt": "Le responsable de l'exploitation de l'API de réservation constate que la nouvelle version a enregistré certaines réservations dans un format que l'ancienne version ne peut pas lire. Quelle décision est incorrecte pour rétablir la consultation des réservations sans perdre les réservations enregistrées ? Choisissez-en une.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Rollback et redéploiement avec AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "Les données ne changent pas lors d’un rollback",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

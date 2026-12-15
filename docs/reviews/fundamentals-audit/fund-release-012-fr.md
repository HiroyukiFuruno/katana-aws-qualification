## fund-release-012
- locale: fr
- revision: 2
- correct: B,E
- asset SHA: 5c4cfd39d05e0a9b4bb87e50b1f703177ecb38a892fe7032913e4ee3f453712e
- question SHA: 039652520f4b9f1386d020de6c4893c437e65be7a33ba6c88c58fddf5738a590
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html|https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html=>https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS reachability: original source 404; whitepaper supplemental URL reachable; provenance partial
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。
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
      "text": "Vérifiez si l’ancienne version peut lire les données écrites par la version mise à jour.",
      "explanation": "Cette vérification est nécessaire pour effectuer un retour à l’ancienne version de l’application."
    },
    {
      "id": "B",
      "text": "Pensez que l’application de l’ancienne version rétablit automatiquement les modifications du schéma.",
      "explanation": "Le déploiement d’une application ne rétablit pas la structure de la base de données."
    },
    {
      "id": "C",
      "text": "Préparez une cible de restauration et vérifiez que l’application peut utiliser les données restaurées.",
      "explanation": "Vous pouvez vérifier que la combinaison des données et de l’application est fonctionnelle."
    },
    {
      "id": "D",
      "text": "Lors d’une restauration à partir d’une sauvegarde, décidez comment traiter les nouvelles réservations créées après la sauvegarde.",
      "explanation": "Les données créées après le point de restauration risquent d’être perdues."
    },
    {
      "id": "E",
      "text": "Puisque la sauvegarde a été créée avec succès, ignorez la validation de la procédure de restauration.",
      "explanation": "La seule existence d’une sauvegarde ne permet pas de confirmer la procédure de restauration ni le temps nécessaire."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-012",
  "objectiveId": "release-4",
  "prompt": "Une version mise à jour d’une API de réservations modifie également la structure des données. L’équipe d’exploitation planifie jusqu’où l’application et les données peuvent être restaurées en cas d’incident. Sélectionnez deux idées incorrectes.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Conseils prescriptifs AWS : modifications du schéma de base de données",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "title": "Distinguer la restauration de l’application de celle des données",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

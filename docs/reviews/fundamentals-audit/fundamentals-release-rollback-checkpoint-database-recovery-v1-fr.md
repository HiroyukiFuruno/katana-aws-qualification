## fundamentals.release-rollback.checkpoint.database-recovery.v1
- locale: fr
- revision: 2
- correct: C,D
- asset SHA: 5c4cfd39d05e0a9b4bb87e50b1f703177ecb38a892fe7032913e4ee3f453712e
- question SHA: d2d406d62f7e12be8e5a768cd129bd646e070c227d91a5d7d39651a98b870245
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html|https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html|https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html=>https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS reachability: original source 404; whitepaper supplemental URL reachable; provenance partial
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。 現行resolverの非ja表示先を反映し、testingはLambda testing guide、database recoveryはRDS restore from snapshotの直接事実を補助根拠として確認した。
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
  "id": "fundamentals.release-rollback.checkpoint.database-recovery.v1",
  "sectionId": "database-recovery",
  "objectiveId": "release-4",
  "prompt": "Les anciennes et nouvelles API de commandes fonctionnant simultanément, vous modifiez la colonne qui stocke les destinations de livraison. Sélectionnez deux actions que le personnel d’exploitation doit effectuer pour assurer une migration et une récupération sûres.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "Supprimer l’ancienne colonne alors que la version précédente est encore en cours d’exécution",
      "explanation": "Si la version précédente utilise cette colonne, le traitement échouera."
    },
    {
      "id": "B",
      "text": "Ne pas enregistrer les modifications de la base de données",
      "explanation": "Un historique des modifications est nécessaire pour enquêter sur les incidents et décider comment restaurer le système."
    },
    {
      "id": "C",
      "text": "Ajouter la nouvelle colonne et tester à l’avance les opérations de lecture et d’écriture des anciennes et nouvelles versions",
      "explanation": "Cela permet de vérifier que les versions précédente et mise à jour peuvent utiliser la même base de données."
    },
    {
      "id": "D",
      "text": "Restaurer une sauvegarde dans un environnement distinct et essayer de vérifier les données des commandes",
      "explanation": "Cela permet de vérifier les données et les procédures nécessaires après la restauration."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "Conseils prescriptifs AWS : modifications du schéma de base de données",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "Créer une structure de données utilisable par les anciennes et les nouvelles applications",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "Cela permet de vérifier que les versions précédente et mise à jour peuvent utiliser la même base de données. Cela permet de vérifier les données et les procédures nécessaires après la restauration.",
    "concept": "Ajoutez et migrez d’abord, puis supprimez l’ancienne structure lorsque la version précédente n’est plus nécessaire."
  }
}
```

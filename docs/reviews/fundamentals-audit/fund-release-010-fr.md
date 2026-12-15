## fund-release-010
- locale: fr
- revision: 2
- correct: A
- asset SHA: 5c4cfd39d05e0a9b4bb87e50b1f703177ecb38a892fe7032913e4ee3f453712e
- question SHA: 7b1d012cc4009fa851d9454432e87d8abb2ecfad31d624ac76cb27225f978889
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
      "text": "Ajoutez la nouvelle colonne et gardez l’ancienne colonne utilisable pendant la période de migration.",
      "explanation": "Les données peuvent être traitées même lorsque les anciennes et les nouvelles applications s’exécutent simultanément."
    },
    {
      "id": "B",
      "text": "Supprimez d’abord l’ancienne colonne, puis déployez la version mise à jour.",
      "explanation": "Pendant la migration, l’ancienne version ne peut pas utiliser l’ancienne colonne, ce qui fait échouer le traitement."
    },
    {
      "id": "C",
      "text": "Supprimez l’ancienne colonne sans confirmer que la migration des données est terminée.",
      "explanation": "Si des données sont oubliées pendant la migration, des valeurs risquent d’être perdues."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-010",
  "objectiveId": "release-4",
  "prompt": "La personne responsable de l’API des membres renomme une colonne des données des membres tout en exécutant l’ancienne version et la version mise à jour en parallèle. Sélectionnez une procédure sûre.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "database-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "Conseils prescriptifs AWS : modifications du schéma de base de données",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "title": "Conserver des colonnes utilisables par les anciennes et les nouvelles versions",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

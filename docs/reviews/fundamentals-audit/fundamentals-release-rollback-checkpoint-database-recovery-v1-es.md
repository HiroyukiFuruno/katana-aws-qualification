## fundamentals.release-rollback.checkpoint.database-recovery.v1
- locale: es
- revision: 2
- correct: C,D
- asset SHA: 44cba027fd0cb2b1cd3dfc47f5cd6fe9a431935205963a4890278cb6b8e3e119
- question SHA: 6633d229469ca69a337b655a0b7000ac69938d7651ef31b2e6ad1ee5a28aa3ef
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.database-recovery.v1",
  "sectionId": "database-recovery",
  "objectiveId": "release-4",
  "prompt": "Las API de pedidos antigua y nueva se ejecutan simultáneamente y vas a cambiar la columna que almacena los destinos de entrega. Selecciona dos acciones que el personal de operaciones debe realizar para garantizar una migración y una recuperación seguras.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "Eliminar la columna antigua mientras la versión anterior sigue ejecutándose",
      "explanation": "Si la versión anterior usa esa columna, el procesamiento fallará."
    },
    {
      "id": "B",
      "text": "No registrar los cambios de la base de datos",
      "explanation": "Se necesita un historial de cambios para investigar los incidentes y decidir cómo restaurar el sistema."
    },
    {
      "id": "C",
      "text": "Añadir la columna nueva y probar de antemano las operaciones de lectura y escritura de las versiones antigua y nueva",
      "explanation": "Esto verifica que las versiones anterior y actualizada puedan usar la misma base de datos."
    },
    {
      "id": "D",
      "text": "Restaurar una copia de seguridad en un entorno independiente e intentar verificar los datos de los pedidos",
      "explanation": "Esto verifica los datos y los procedimientos necesarios después de la restauración."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "AWS Prescriptive Guidance: cambios del esquema de la base de datos",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "Crear una estructura de datos que puedan usar las aplicaciones antigua y nueva",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "Esto verifica que las versiones anterior y actualizada puedan usar la misma base de datos. Esto verifica los datos y los procedimientos necesarios después de la restauración.",
    "concept": "Añade y migra primero; después, elimina la estructura antigua cuando la versión anterior ya no sea necesaria."
  }
}
```

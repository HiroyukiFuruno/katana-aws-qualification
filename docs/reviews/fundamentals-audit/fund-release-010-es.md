## fund-release-010
- locale: es
- revision: 2
- correct: A
- asset SHA: 44cba027fd0cb2b1cd3dfc47f5cd6fe9a431935205963a4890278cb6b8e3e119
- question SHA: 0984b383ab31c25f6a11ee016ea2402995578e99f6e6db01eb879ac3dd4e85d0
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "Añada la columna nueva y mantenga disponible la columna antigua durante el período de migración.",
      "explanation": "Los datos se pueden procesar incluso mientras las aplicaciones antigua y nueva se ejecutan simultáneamente."
    },
    {
      "id": "B",
      "text": "Elimine primero la columna antigua y, después, implemente la versión actualizada.",
      "explanation": "Durante la migración, la versión anterior no puede utilizar la columna antigua, por lo que el procesamiento falla."
    },
    {
      "id": "C",
      "text": "Elimine la columna antigua sin confirmar que la migración de datos ha finalizado.",
      "explanation": "Si se omiten datos durante la migración, podrían perderse valores."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-010",
  "objectiveId": "release-4",
  "prompt": "La persona responsable de la API de miembros cambia el nombre de una columna de los datos de los miembros mientras ejecuta en paralelo la versión anterior y la actualizada. Seleccione un procedimiento seguro.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "database-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guía prescriptiva de AWS: cambios en el esquema de la base de datos",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "title": "Conservar columnas utilizables por las versiones antigua y nueva",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

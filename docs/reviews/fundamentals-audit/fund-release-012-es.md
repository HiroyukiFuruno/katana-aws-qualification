## fund-release-012
- locale: es
- revision: 2
- correct: B,E
- asset SHA: 44cba027fd0cb2b1cd3dfc47f5cd6fe9a431935205963a4890278cb6b8e3e119
- question SHA: 0f689649ff545089397de4805520758ccc262cae48458aba27c5004f5949af92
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
      "text": "Compruebe si la versión anterior puede leer los datos escritos por la versión actualizada.",
      "explanation": "Esta comprobación es necesaria para revertir la aplicación."
    },
    {
      "id": "B",
      "text": "Suponga que aplicar la versión anterior también revierte automáticamente los cambios del esquema.",
      "explanation": "La implementación de la aplicación no revierte la estructura de la base de datos."
    },
    {
      "id": "C",
      "text": "Prepare un destino de restauración y compruebe que la aplicación puede utilizar los datos restaurados.",
      "explanation": "Puede verificar que la combinación de los datos y la aplicación funciona correctamente."
    },
    {
      "id": "D",
      "text": "Al restaurar a partir de una copia de seguridad, decida cómo tratar las nuevas reservas creadas después de realizarla.",
      "explanation": "Los datos creados después del momento de la restauración podrían perderse."
    },
    {
      "id": "E",
      "text": "Como la copia de seguridad se creó correctamente, omita la validación del procedimiento de restauración.",
      "explanation": "La existencia de una copia de seguridad por sí sola no confirma el procedimiento de restauración ni el tiempo necesario."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-012",
  "objectiveId": "release-4",
  "prompt": "Una versión actualizada de una API de reservas también cambia la estructura de los datos. El equipo de operaciones está planificando hasta qué punto se pueden restaurar la aplicación y los datos durante un fallo. Seleccione dos ideas incorrectas.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Guía prescriptiva de AWS: cambios en el esquema de la base de datos",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "title": "Distinguir la recuperación de la aplicación de la recuperación de los datos",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

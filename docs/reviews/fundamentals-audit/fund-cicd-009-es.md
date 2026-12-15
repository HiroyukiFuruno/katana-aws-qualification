## fund-cicd-009
- locale: es
- revision: 4
- correct: B,E
- asset SHA: f20c98a4c8ae2ca854cebe7f88c150dd98f82b5fffb782971ae4bceae2af2cfa
- question SHA: 51784091c1f5a7e2cf4d458f904883cf9c44fb88bcb40a55ca8cb0dca6696c19
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html|https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html|https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: promotion環境を変えてもartifact integrityと承認境界を維持する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Incrustar la URL de cada entorno y volver a compilar el artefacto de producción.",
      "explanation": "Volver a compilarlo crea una diferencia con respecto al artefacto probado."
    },
    {
      "id": "B",
      "text": "Proporcionar la URL de destino como configuración externa y desplegar en el entorno siguiente el digest probado en el entorno de prueba.",
      "explanation": "Esto gestiona las diferencias entre entornos sin volver a crear el artefacto y mantiene idénticos el objeto probado y el desplegado."
    },
    {
      "id": "C",
      "text": "Hacer que un responsable cambie manualmente el destino de producción cada vez, sin conservar ningún registro.",
      "explanation": "Esto hace perder la reproducibilidad y la auditabilidad."
    },
    {
      "id": "D",
      "text": "Usar la etiqueta «latest» significa que no es necesario identificar el artefacto probado.",
      "explanation": "La etiqueta «latest» por sí sola no permite fijar el artefacto que se despliega realmente."
    },
    {
      "id": "E",
      "text": "Asociar y almacenar el commit de origen, el digest del artefacto y los resultados de las pruebas.",
      "explanation": "Es la acción correcta porque permite rastrear el cambio, el artefacto y las pruebas."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-cicd-009",
  "objectiveId": "cicd-3",
  "prompt": "Va a desplegar en el entorno siguiente un servicio web cuya URL de destino difiere entre los entornos de prueba y producción, manteniendo el mismo artefacto. Seleccione dos acciones correctas.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "correct",
  "source": {
    "label": "Artefactos de AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "Diferencias entre entornos y promoción",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

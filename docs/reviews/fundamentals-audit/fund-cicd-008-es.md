## fund-cicd-008
- locale: es
- revision: 4
- correct: A,D
- asset SHA: f20c98a4c8ae2ca854cebe7f88c150dd98f82b5fffb782971ae4bceae2af2cfa
- question SHA: c6a023283348f693955863c0189707154356464b98665423b396c8fa405ad968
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
- condition-change: 条件変更: build出力を変えてもartifactの生成/受け渡しを明示し、手動再作成に依存しない。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Usar únicamente la memoria del responsable de la versión como evidencia de la correspondencia entre los artefactos y las pruebas.",
      "explanation": "Esto es incorrecto. No es evidencia reproducible."
    },
    {
      "id": "B",
      "text": "Guardar el commit de origen, la versión o el digest del artefacto y los resultados de las pruebas.",
      "explanation": "Esta es la acción correcta para asociar el cambio, el artefacto implementado y los resultados de las pruebas."
    },
    {
      "id": "C",
      "text": "Usar también para la implementación en producción el digest probado en el entorno de validación.",
      "explanation": "Esta es la acción correcta para mantener idénticos el artefacto probado y el artefacto implementado."
    },
    {
      "id": "D",
      "text": "Registrar un artefacto recreado para producción como si fuera igual al artefacto probado.",
      "explanation": "Esto es incorrecto. El artefacto recreado puede ser diferente del artefacto probado."
    },
    {
      "id": "E",
      "text": "Proporcionar los destinos de conexión específicos del entorno como configuración externa y no cambiar el artefacto en sí.",
      "explanation": "Esta es la acción correcta para gestionar las diferencias de entorno manteniendo el mismo artefacto."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-008",
  "objectiveId": "cicd-3",
  "prompt": "Un auditor verifica la correspondencia entre los artefactos implementados en producción y las pruebas. Seleccione dos acciones incorrectas.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Artefactos de AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "Seguimiento de artefactos de producción",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

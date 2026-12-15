## fund-cicd-003
- locale: es
- revision: 4
- correct: B,D
- asset SHA: f20c98a4c8ae2ca854cebe7f88c150dd98f82b5fffb782971ae4bceae2af2cfa
- question SHA: 93f69174e2be32c79b4f941ade3c0e2410d79a82b44cfca615a47bab7e35dd94
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html|https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_dev_integ_test_val_chg.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: approvalやrollback条件を変えてもproduction promotion前の品質/承認境界を維持する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Como la CI se completó correctamente, desplegar en producción sin comprobar el plan de monitorización ni la siguiente puerta de calidad.",
      "explanation": "El éxito de la CI por sí solo no garantiza la seguridad en producción; es necesario evaluar las condiciones del siguiente despliegue."
    },
    {
      "id": "B",
      "text": "Evaluar la siguiente puerta de calidad y las condiciones de despliegue para la solución candidata que superó las comprobaciones establecidas.",
      "explanation": "Los resultados de CI son evidencias de pruebas que se utilizan para las decisiones posteriores."
    },
    {
      "id": "C",
      "text": "Descartar los resultados de las pruebas y volver a compilar manualmente desde el mismo código fuente para producción.",
      "explanation": "Esto rompe la correspondencia con los resultados de las pruebas y puede cambiar el artefacto que se despliega."
    },
    {
      "id": "D",
      "text": "No permitir que las comprobaciones fallidas avancen; revisar los registros y los cambios, corregir el problema y volver a ejecutar las comprobaciones.",
      "explanation": "Esto detiene los fallos en una fase temprana y verifica la corrección mediante las mismas comprobaciones."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cicd-003",
  "objectiveId": "cicd-1",
  "prompt": "La persona responsable de la versión utiliza los resultados de CI de la API de pedidos para decidir si debe desplegarla en el siguiente entorno. Seleccione dos acciones adecuadas.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "correct",
  "source": {
    "label": "Conceptos de AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Uso de los resultados de CI",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

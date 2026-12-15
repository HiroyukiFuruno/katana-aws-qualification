## fundamentals.cicd.checkpoint.continuous-integration.v2
- locale: es
- revision: 2
- correct: A
- asset SHA: f20c98a4c8ae2ca854cebe7f88c150dd98f82b5fffb782971ae4bceae2af2cfa
- question SHA: 6ff40c835e7314cb2183ba5ab35dea08af59d8baa6e515197dd346fd41600be6
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: source変更頻度を変えても統合後の自動build/testを継続する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.continuous-integration.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Integrar cambios pequeños y probarlos de inmediato",
  "prompt": "Justo después de que el equipo de desarrollo registre un cambio, fallan las pruebas automatizadas de la API de pedidos. Seleccione una acción que se deba realizar como parte del proceso de integración continua.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-1",
  "sectionId": "continuous-integration",
  "application": "recall",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Detener la distribución al siguiente entorno y volver a ejecutar las mismas pruebas después de corregir el problema",
      "explanation": "Detener el fallo pronto y validar la corrección."
    },
    {
      "id": "B",
      "text": "Ignorar el fallo y distribuir a producción",
      "explanation": "Esto contradice el propósito de la CI."
    },
    {
      "id": "C",
      "text": "Eliminar las pruebas",
      "explanation": "Ya no se podrán detectar los defectos."
    }
  ],
  "source": {
    "label": "Conceptos de AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "learning": {
    "reason": "Un fallo de CI detiene las etapas posteriores.",
    "concept": "CI"
  }
}
```

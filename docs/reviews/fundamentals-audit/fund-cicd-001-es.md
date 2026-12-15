## fund-cicd-001
- locale: es
- revision: 4
- correct: A
- asset SHA: f20c98a4c8ae2ca854cebe7f88c150dd98f82b5fffb782971ae4bceae2af2cfa
- question SHA: 575c78f11b1ac7aeac78d394b62abe79d3668161e821e010ae29465b0e0abcd2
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
- condition-change: 条件変更: source/build/test actionを変えてもpipeline stageの順序と自動実行責務を分ける。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Integrar los commits y ejecutar automáticamente las compilaciones y las pruebas para inspeccionar los cambios rápidamente.",
      "explanation": "La CI utiliza los commits como punto de partida para realizar compilaciones y pruebas, y detecta los fallos en una etapa temprana."
    },
    {
      "id": "B",
      "text": "Si la CI tiene éxito, la seguridad de producción queda garantizada sin condiciones.",
      "explanation": "El éxito de la CI significa que las comprobaciones definidas se realizaron correctamente; no garantiza la ausencia de todos los riesgos de producción."
    },
    {
      "id": "C",
      "text": "Comprobar únicamente que la compilación tenga éxito y ejecutar las pruebas después del despliegue en producción.",
      "explanation": "La CI requiere ejecutar compilaciones y pruebas para que los fallos no pasen a las etapas posteriores."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cicd-001",
  "objectiveId": "cicd-1",
  "prompt": "El equipo de desarrollo quiere inspeccionar rápidamente los cambios justo después de recibir un commit de la API de pedidos. Elija una descripción correcta de la integración continua (CI).",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "correct",
  "source": {
    "label": "Conceptos de AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "La función de la CI",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

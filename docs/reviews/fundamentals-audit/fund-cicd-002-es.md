## fund-cicd-002
- locale: es
- revision: 4
- correct: C
- asset SHA: f20c98a4c8ae2ca854cebe7f88c150dd98f82b5fffb782971ae4bceae2af2cfa
- question SHA: 825e2ecc10d8a4b49bd39980c529d986a854cd1fa435b29a99af43718515341c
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
- condition-change: 条件変更: triggerを変えてもsource versionとpipeline executionを追跡し、手動コピーを前提にしない。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Ejecutar la misma compilación y las mismas pruebas para cada commit pequeño.",
      "explanation": "Cuanto menor sea la distancia entre un cambio y los resultados de las comprobaciones, más fácil será rastrear la causa."
    },
    {
      "id": "B",
      "text": "Si se produce un fallo, comprobar los registros, las entradas y los cambios, y volver a ejecutar las mismas comprobaciones después de corregirlo.",
      "explanation": "Este es el enfoque correcto: no pasar el fallo a las etapas posteriores y comprobarlo en las mismas condiciones."
    },
    {
      "id": "C",
      "text": "No conservar los registros de fallos; reunir varias semanas de cambios y revisarlos manualmente después.",
      "explanation": "Esto es incorrecto. Las diferencias se vuelven mayores y se pierde la base para la corrección, por lo que no se puede delimitar la causa."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cicd-002",
  "objectiveId": "cicd-1",
  "prompt": "El equipo de desarrollo que modificó la API de pedidos quiere delimitar la causa de un fallo durante la integración. Elija un enfoque incorrecto.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Conceptos de AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Rastrear la causa de los fallos de integración",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

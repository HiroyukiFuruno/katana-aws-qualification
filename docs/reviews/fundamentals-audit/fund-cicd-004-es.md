## fund-cicd-004
- locale: es
- revision: 4
- correct: B,E
- asset SHA: f20c98a4c8ae2ca854cebe7f88c150dd98f82b5fffb782971ae4bceae2af2cfa
- question SHA: e26434b968d803e9219f0a1537357261bb536ea71ddf026536aae9a00a135f61
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html|https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_dev_integ_test_val_chg.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: 承認者や環境を変えてもmanual approvalを必要箇所へ限定し、無条件自動昇格にしない。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "La entrega continua mantiene los cambios probados en un estado en el que pueden publicarse en cualquier momento.",
      "explanation": "Esta es la descripción correcta de delivery."
    },
    {
      "id": "B",
      "text": "La entrega continua es un método que siempre despliega automáticamente hasta producción sin aprobación humana.",
      "explanation": "Esto es incorrecto. El despliegue automático hasta producción sin aprobación humana es el despliegue continuo."
    },
    {
      "id": "C",
      "text": "El despliegue continuo es un método que despliega automáticamente hasta producción los cambios que han superado las puertas de calidad definidas.",
      "explanation": "Esta es la descripción correcta de deployment."
    },
    {
      "id": "D",
      "text": "La aprobación manual no sustituye a las pruebas; puede servir como punto de decisión para comprobar el impacto y la monitorización.",
      "explanation": "Esto coincide con la función de la aprobación descrita en el enunciado."
    },
    {
      "id": "E",
      "text": "Si se establece una aprobación manual, no es necesario ejecutar compilaciones ni pruebas.",
      "explanation": "Esto es incorrecto. La aprobación no sustituye a las comprobaciones automatizadas."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-cicd-004",
  "objectiveId": "cicd-2",
  "prompt": "La persona responsable de la versión elige cómo desplegar la API de pedidos desde el entorno de validación hasta producción. Seleccione dos afirmaciones incorrectas sobre la entrega continua y el despliegue continuo.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Aprobaciones de AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "title": "delivery y deployment",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

## fundamentals.observability.checkpoint.improvement.v1
- locale: es
- revision: 2
- correct: C
- asset SHA: 9e3501de2fbd8075ad455ea799615a6859243b1fdea279371987b920b57a1da1
- question SHA: df7f38861c9795134a38e42bf84fad0fe6b4d6afc6b4ee9884db6558c74bbdb9
- source URLs: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS URL: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- display URL: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- display sources: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html=>https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: trace結果を変えても観測結果から改善仮説を作り再測定する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.improvement.v1",
  "sectionId": "improvement",
  "objectiveId": "improvement",
  "category": "fundamentals.observability",
  "revision": 2,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "title": "Formular hipótesis sobre las causas y medir la eficacia de las medidas",
  "prompt": "Después de que un responsable de operaciones despliega la API de pedidos en producción, aumenta el tiempo de respuesta. Seleccione el método más adecuado para determinar si este despliegue fue la causa.",
  "choices": [
    {
      "id": "A",
      "text": "Confirmar la causa en cuanto la respuesta se ralentice justo después del despliegue",
      "explanation": "El volumen de solicitudes o el estado de las dependencias también puede haber cambiado durante el mismo período."
    },
    {
      "id": "B",
      "text": "Eliminar la métrica de latencia y devolver el panel de supervisión a la normalidad",
      "explanation": "Cambiar la visualización no reduce el tiempo de espera del usuario."
    },
    {
      "id": "C",
      "text": "Comparar el antes y el después del cambio con la misma carga y las mismas condiciones de agregación, y comprobar también los registros y las trazas",
      "explanation": "Mantener iguales las condiciones de comparación ayuda a separar el impacto del cambio de otros factores."
    },
    {
      "id": "D",
      "text": "Cambiar el objetivo del tiempo de respuesta basándose en una sola métrica",
      "explanation": "Cambiar el objetivo antes de investigar cuánto durará ese estado no permite determinar la causa."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS X-Ray: trazas",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "learning": {
    "reason": "Mantener iguales las condiciones de comparación ayuda a separar el impacto del cambio de otros factores.",
    "concept": "Las hipótesis se verifican dentro de un alcance limitado."
  }
}
```

## fund-observe-110
- locale: es
- revision: 2
- correct: B,E
- asset SHA: 9e3501de2fbd8075ad455ea799615a6859243b1fdea279371987b920b57a1da1
- question SHA: 9fa0129124dbaa807cefe709efc248ce9b5afb9c52cc310f1f627222582b25fd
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: distributed pathを変えてもtrace contextを伝播し、ログ単独で全経路を推測しない。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Registre la hora de aparición, la operación objetivo, el impacto en los usuarios y los cambios realizados inmediatamente antes.",
      "explanation": "Después podrá comprobar los registros y las métricas en las mismas condiciones."
    },
    {
      "id": "B",
      "text": "Determine que una métrica es la causa en cuanto cambie al mismo tiempo.",
      "explanation": "Un cambio simultáneo por sí solo no demuestra la relación entre causa y efecto."
    },
    {
      "id": "C",
      "text": "Plantee posibles causas a partir de los datos observados y la configuración del sistema.",
      "explanation": "Esto permite relacionar las posibles causas con los datos que se comprobarán a continuación."
    },
    {
      "id": "D",
      "text": "Considere qué se registraría si cada posibilidad fuera correcta y compárelo con los registros y las trazas.",
      "explanation": "Las posibles causas pueden compararse mediante pruebas."
    },
    {
      "id": "E",
      "text": "Excluya los resultados que no coincidan con la evaluación inicial y no vuelva a revisar las posibles causas.",
      "explanation": "Los resultados que no coinciden con la evaluación también sirven para revisar la hipótesis."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-110",
  "objectiveId": "improvement",
  "prompt": "En la API de pedidos se producen tiempos de espera intermitentes. Al investigar la causa del incidente, seleccione dos acciones incorrectas.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray: trazas",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "Validar una hipótesis de incidente",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

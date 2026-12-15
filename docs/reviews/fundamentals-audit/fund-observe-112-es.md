## fund-observe-112
- locale: es
- revision: 2
- correct: C,E
- asset SHA: 9e3501de2fbd8075ad455ea799615a6859243b1fdea279371987b920b57a1da1
- question SHA: ee6eab1f9409fb367d6be9cda47733f49ea01f3436b47442b69b5ecb34b7ef37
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
- condition-change: 条件変更: trace samplingを変えても欠落を前提にし、metric/logsと組み合わせて診断する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Compruebe el volumen de solicitudes, el estado de las dependencias y las trazas de las operaciones pertinentes para acotar las posibles causas.",
      "explanation": "Comparar varios datos ayuda a validar las posibles causas."
    },
    {
      "id": "B",
      "text": "Para la misma operación de API, compare la tasa de errores y el tiempo de respuesta antes y después del cambio con condiciones equivalentes.",
      "explanation": "Esto permite confirmar si ha mejorado el impacto sobre los usuarios."
    },
    {
      "id": "C",
      "text": "Considerar la carga de CPU como la única causa solo porque la utilización de la CPU y los errores 5xx aumentaron durante el mismo periodo.",
      "explanation": "Otros factores, como el volumen de solicitudes, pueden haber afectado a ambos."
    },
    {
      "id": "D",
      "text": "Pruebe la mitigación en parte del entorno y mida si el cambio reduce las anomalías.",
      "explanation": "Esto permite investigar si la mitigación funcionó mientras se limita el impacto."
    },
    {
      "id": "E",
      "text": "Comparar directamente las tasas de cumplimiento del SLO antes y después del cambio aunque difieran los periodos de agregación o las operaciones de API.",
      "explanation": "Cuando difieren los periodos o las operaciones, también cambian las solicitudes evaluadas, por lo que resulta difícil determinar si la diferencia se debe a la eficacia de la mitigación."
    }
  ],
  "correct": [
    "C",
    "E"
  ],
  "id": "fund-observe-112",
  "objectiveId": "improvement",
  "prompt": "La persona responsable de la API de pedidos observa que han aumentado tanto el número de errores HTTP 5xx como la utilización de la CPU. Elija dos respuestas incorrectas sobre la investigación de la causa y la confirmación de la eficacia de la mitigación.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray: trazas",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "Evaluar la mitigación de la carga de CPU",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

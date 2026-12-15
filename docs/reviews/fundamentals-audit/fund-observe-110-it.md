## fund-observe-110
- locale: it
- revision: 2
- correct: B,E
- asset SHA: ba3a4f471f1dbbd336d74f911d92a0fac85b2161c7ec294043755d2165f48c89
- question SHA: 50bbfbbd1fd4f372ce992725a417137363e48cd039602699b35cfbde9739516e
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Registrare l’ora dell’evento, l’operazione di destinazione, l’impatto sugli utenti e le modifiche effettuate immediatamente prima.",
      "explanation": "In seguito è possibile controllare log e metriche nelle stesse condizioni."
    },
    {
      "id": "B",
      "text": "Stabilire che una singola metrica sia la causa non appena cambia nello stesso momento.",
      "explanation": "Un cambiamento simultaneo da solo non dimostra il rapporto tra causa ed effetto."
    },
    {
      "id": "C",
      "text": "Formulare possibili cause a partire dai dati osservati e dalla configurazione del sistema.",
      "explanation": "Questo consente di collegare le possibili cause ai dati da verificare successivamente."
    },
    {
      "id": "D",
      "text": "Considerare che cosa verrebbe registrato se ogni candidato fosse corretto e confrontarlo con log e trace.",
      "explanation": "Le possibili cause possono essere confrontate usando prove."
    },
    {
      "id": "E",
      "text": "Escludere i risultati che non corrispondono alla valutazione iniziale e non riesaminare le possibili cause.",
      "explanation": "Anche i risultati che non corrispondono alla valutazione forniscono materiale per correggere l’ipotesi."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-110",
  "objectiveId": "improvement",
  "prompt": "Nell’API degli ordini si verificano timeout intermittenti. Quando il responsabile indaga sulla causa dell’incidente, seleziona due azioni errate.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray: tracce",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "Verifica di un’ipotesi di incidente",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

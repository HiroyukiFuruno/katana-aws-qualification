## fund-observe-112
- locale: it
- revision: 2
- correct: C,E
- asset SHA: ba3a4f471f1dbbd336d74f911d92a0fac85b2161c7ec294043755d2165f48c89
- question SHA: 4cd9636e29707c8f7013cd281129aa2c09bbf0eae057e2f02b8f5cc074adb7a1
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Controlla il volume delle richieste, lo stato delle dipendenze e le tracce delle operazioni interessate per restringere le possibili cause.",
      "explanation": "Il confronto di più dati aiuta a convalidare le possibili cause."
    },
    {
      "id": "B",
      "text": "Per la stessa operazione API, confronta il tasso di errore e il tempo di risposta prima e dopo la modifica, mantenendo condizioni equivalenti.",
      "explanation": "Questo consente di verificare se l’impatto sugli utenti è migliorato."
    },
    {
      "id": "C",
      "text": "Considerare il carico della CPU l’unica causa solo perché l’utilizzo della CPU e gli errori 5xx sono aumentati nello stesso periodo.",
      "explanation": "Altri fattori, come il volume delle richieste, possono aver influito su entrambi."
    },
    {
      "id": "D",
      "text": "Prova la mitigazione in parte dell’ambiente e misura se la modifica riduce le anomalie.",
      "explanation": "Questo consente di verificare se la mitigazione ha funzionato limitando al contempo l’impatto."
    },
    {
      "id": "E",
      "text": "Confrontare direttamente i tassi di raggiungimento dello SLO prima e dopo la modifica anche quando i periodi di aggregazione o le operazioni API sono diversi.",
      "explanation": "Quando i periodi o le operazioni sono diversi, cambiano anche le richieste valutate; pertanto è difficile determinare se la differenza sia dovuta all’efficacia della mitigazione."
    }
  ],
  "correct": [
    "C",
    "E"
  ],
  "id": "fund-observe-112",
  "objectiveId": "improvement",
  "prompt": "La persona responsabile dell’API degli ordini nota che sono aumentati sia il numero di errori HTTP 5xx sia l’utilizzo della CPU. Scegli due risposte errate riguardo all’indagine sulla causa e alla verifica dell’efficacia della mitigazione.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray: tracce",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "Valutare la mitigazione del carico della CPU",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

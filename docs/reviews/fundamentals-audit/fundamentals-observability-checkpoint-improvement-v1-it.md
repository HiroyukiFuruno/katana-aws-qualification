## fundamentals.observability.checkpoint.improvement.v1
- locale: it
- revision: 2
- correct: C
- asset SHA: ba3a4f471f1dbbd336d74f911d92a0fac85b2161c7ec294043755d2165f48c89
- question SHA: 03641b5b464d24c8356879fe77e458bc5b98d6adc425864c763fd8f1823308ca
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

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
  "title": "Formulare ipotesi sulle cause e misurare l’efficacia delle contromisure",
  "prompt": "Dopo che un addetto alle operazioni distribuisce l’API degli ordini in produzione, il tempo di risposta aumenta. Seleziona il metodo più appropriato per verificare se la causa è questa distribuzione.",
  "choices": [
    {
      "id": "A",
      "text": "Confermare la causa non appena la risposta diventa più lenta subito dopo la distribuzione",
      "explanation": "Nello stesso periodo potrebbero essere cambiati anche il volume delle richieste o lo stato delle dipendenze."
    },
    {
      "id": "B",
      "text": "Rimuovere la metrica della latenza e riportare alla normalità il pannello di monitoraggio",
      "explanation": "Cambiare la visualizzazione non riduce il tempo di attesa dell’utente."
    },
    {
      "id": "C",
      "text": "Confrontare il prima e il dopo della modifica mantenendo uguali il carico e le condizioni di aggregazione, quindi controllare anche log e tracce",
      "explanation": "Mantenere uguali le condizioni di confronto aiuta a distinguere l’impatto della modifica dagli altri fattori."
    },
    {
      "id": "D",
      "text": "Modificare l’obiettivo del tempo di risposta sulla base di una sola metrica",
      "explanation": "Modificare l’obiettivo prima di verificare quanto durerà questa condizione non permette di individuarne la causa."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS X-Ray: tracce",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "learning": {
    "reason": "Mantenere uguali le condizioni di confronto aiuta a distinguere l’impatto della modifica dagli altri fattori.",
    "concept": "Le ipotesi vengono verificate entro un ambito ristretto."
  }
}
```

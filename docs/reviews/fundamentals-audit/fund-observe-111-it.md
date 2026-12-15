## fund-observe-111
- locale: it
- revision: 3
- correct: A,D
- asset SHA: ba3a4f471f1dbbd336d74f911d92a0fac85b2161c7ec294043755d2165f48c89
- question SHA: 844452f5a638b2dea10949bf3a0db7d3004a3244c9690a170a72a5411f282d60
- source URLs: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- AWS URL: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- display URL: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- display sources: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html=>https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: RDS Proxy metricを変えてもCloudWatch metricのdimension/statisticを確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Concludere che anche il tempo di attesa degli utenti si sia ridotto solo perché l’utilizzo della CPU è diminuito.",
      "explanation": "Misurare il tempo di attesa degli utenti e il tasso di errori per verificare l’impatto effettivo."
    },
    {
      "id": "B",
      "text": "Confrontare i tempi di risposta e i tassi di errori prima e dopo la modifica, mantenendo uguali l’operazione di destinazione, la durata del periodo di aggregazione e il carico.",
      "explanation": "Mantenere uguali le condizioni di confronto facilita l’analisi dell’impatto della modifica."
    },
    {
      "id": "C",
      "text": "Confrontare DatabaseConnectionsBorrowLatency di RDS Proxy prima e dopo la modifica per verificare se si è ridotto il tempo impiegato dal proxy per ottenere una connessione al database.",
      "explanation": "Questa metrica indica in microsecondi quanto tempo ha impiegato RDS Proxy per ottenere una connessione al database. Il tempo di risposta dell’API degli ordini deve essere misurato separatamente."
    },
    {
      "id": "D",
      "text": "Modificare contemporaneamente le impostazioni di tutti gli ambienti basandosi soltanto sul fatto che l’attesa della connessione e il ritardo delle risposte si sono verificati nello stesso momento.",
      "explanation": "Il verificarsi simultaneo dei cambiamenti, da solo, non consente di stabilire la causa. La verifica in alcuni ambienti può limitare l’impatto."
    },
    {
      "id": "E",
      "text": "Registrare le condizioni della modifica, i risultati e gli aspetti ancora sconosciuti.",
      "explanation": "In questo modo è possibile verificare in seguito la base della decisione e riprodurre le stesse condizioni in un’indagine successiva."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-111",
  "objectiveId": "improvement",
  "prompt": "L’API degli ordini si connette ad Amazon RDS for PostgreSQL tramite Amazon RDS Proxy. La conferma degli ordini è diventata più lenta e il team operativo sospetta che la causa sia il tempo di attesa prima che RDS Proxy conceda una connessione al database. Se le impostazioni del pool di connessioni di RDS Proxy vengono modificate solo in alcuni ambienti, seleziona due metodi errati per verificarne l’effetto.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Metriche di Amazon RDS Proxy",
    "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html"
  },
  "title": "Verifica del pool di connessioni al database",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

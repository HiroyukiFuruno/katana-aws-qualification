## fund-observe-109
- locale: it
- revision: 3
- correct: A,D
- asset SHA: ba3a4f471f1dbbd336d74f911d92a0fac85b2161c7ec294043755d2165f48c89
- question SHA: 5024d94aea725ad6ee6fcfe76718cfa4a9488c60e8fee9d408775b9783c8bee7
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: latency SLOへ変えても測定範囲・window・error budgetを明示する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Definire quali risultati dell’operazione di conferma contano come successi, nonché l’obiettivo della percentuale di successo e il periodo di valutazione.",
      "explanation": "In questo modo sono chiari numeratore e denominatore e il periodo in cui confrontare i risultati con l’obiettivo."
    },
    {
      "id": "B",
      "text": "Trattare i risultati del mese di calendario e quelli degli ultimi 28 giorni come risultati dello stesso periodo.",
      "explanation": "Le date di inizio e fine sono diverse e possono quindi essere incluse richieste differenti."
    },
    {
      "id": "C",
      "text": "Configurare solo una notifica alla persona responsabile, senza definire la procedura di verifica successiva alla notifica.",
      "explanation": "Anche dopo la notifica non sarebbe possibile stabilire cosa verificare per primo."
    },
    {
      "id": "D",
      "text": "Definire una procedura per distinguere, quando non arrivano dati, se non ci sono stati ordini o se la misurazione si è interrotta, e renderla disponibile dopo la notifica.",
      "explanation": "L’assenza di dati non permette di stabilire se l’obiettivo del tasso di successo è stato raggiunto. Distinguere l’assenza di ordini da un’interruzione della misurazione aiuta a decidere come intervenire."
    },
    {
      "id": "E",
      "text": "Non contare il numero totale di richieste interessate e valutare il raggiungimento dell’obiettivo solo in base al numero di successi.",
      "explanation": "Il solo numero di successi non consente di calcolare una percentuale di successo."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-109",
  "objectiveId": "objectives",
  "prompt": "La persona responsabile dell’operatività dell’API degli ordini valuta, con uno SLO basato sulle richieste di Amazon CloudWatch Application Signals, se la percentuale di richieste di conferma dell’ordine riuscite raggiunge l’obiettivo. Vuole poter intervenire anche quando i dati di misurazione si interrompono. Seleziona due misure da includere nella gestione di SLO e avvisi.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "objectives",
  "selectionPolarity": "correct",
  "source": {
    "label": "Obiettivi del livello di servizio di CloudWatch",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "Progettare SLO e avvisi per l’API degli ordini",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

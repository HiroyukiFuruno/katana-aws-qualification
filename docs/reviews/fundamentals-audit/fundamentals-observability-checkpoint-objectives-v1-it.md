## fundamentals.observability.checkpoint.objectives.v1
- locale: it
- revision: 3
- correct: A,B
- asset SHA: ba3a4f471f1dbbd336d74f911d92a0fac85b2161c7ec294043755d2165f48c89
- question SHA: d4fb613a4d34863f11a17cdce887f80e23cd72e192e07852617b5093eeac1673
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: SLO target/windowを変えても objectiveと測定indicatorを分離する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.objectives.v1",
  "sectionId": "objectives",
  "objectiveId": "objectives",
  "category": "fundamentals.observability",
  "revision": 3,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "title": "Definire le metriche e gli obiettivi di qualità",
  "prompt": "Il team operativo dell’API degli ordini usa CloudWatch per determinare il successo o il fallimento di ogni richiesta e imposta un SLO con l’obiettivo di raggiungere un tasso di successo di almeno il 99,9%. Seleziona due elementi necessari per determinare il tasso di successo e verificare se l’obiettivo è stato raggiunto.",
  "choices": [
    {
      "id": "A",
      "text": "Le operazioni incluse nell’aggregazione e quali risposte contano come riuscite",
      "explanation": "Quando l’ambito e i criteri di successo sono definiti, anche gli altri membri del team possono calcolare il tasso di successo nello stesso modo."
    },
    {
      "id": "B",
      "text": "Il valore obiettivo del 99,9% e il periodo di aggregazione in cui contare le richieste incluse nell’ambito.",
      "explanation": "Per un SLO a livello di richiesta, bisogna verificare di quale periodo aggregare le richieste e quale valore obiettivo deve raggiungere la percentuale risultante."
    },
    {
      "id": "C",
      "text": "Solo il nome dell’SLO da visualizzare",
      "explanation": "Definire un nome non stabilisce come misurare la qualità né le condizioni per raggiungere l’obiettivo."
    },
    {
      "id": "D",
      "text": "Solo la destinazione delle notifiche di allarme",
      "explanation": "La destinazione delle notifiche non è una condizione necessaria per calcolare il raggiungimento dell’obiettivo."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "Amazon CloudWatch: obiettivi a livello di servizio (SLO)",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "learning": {
    "reason": "Quando l’ambito e i criteri di successo sono definiti, anche gli altri membri del team possono calcolare il tasso di successo nello stesso modo. Per valutare l’obiettivo servono sia la percentuale sia il periodo sul quale vengono aggregate le richieste incluse nell’ambito.",
    "concept": "Un SLI è il valore misurato, mentre un SLO è l’obiettivo da raggiungere per quel valore."
  }
}
```

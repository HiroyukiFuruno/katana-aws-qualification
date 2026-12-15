## fund-observe-107
- locale: it
- revision: 3
- correct: A,B
- asset SHA: ba3a4f471f1dbbd336d74f911d92a0fac85b2161c7ec294043755d2165f48c89
- question SHA: 0d9ae1e7ace24da19f19c2d5d4034940cdecf13e13e097b4bb96a023e106393c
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
- condition-change: 条件変更: SLO windowを変えてもerror budgetとavailability targetを同じ期間で評価する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Il numeratore è il numero di richieste di destinazione completate correttamente entro 500 millisecondi",
      "explanation": "Il numeratore comprende il numero di richieste che soddisfano la condizione per essere conteggiate come riuscite."
    },
    {
      "id": "B",
      "text": "Il denominatore è il numero totale di richieste arrivate all’operazione inclusa nell’aggregazione",
      "explanation": "Il denominatore è l’intera popolazione di destinazione, che comprende sia i successi sia gli errori."
    },
    {
      "id": "C",
      "text": "Il denominatore non è necessario; la proporzione può essere calcolata usando solo il numero di richieste riuscite",
      "explanation": "Per calcolare una proporzione è necessario un numero totale di riferimento."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-observe-107",
  "objectiveId": "objectives",
  "prompt": "Il team operativo dell’API degli ordini usa come SLI la proporzione di richieste completate correttamente entro 500 millisecondi. Scegli due elementi corretti della formula di calcolo.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "objectives",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch: obiettivi a livello di servizio (SLO)",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "Tasso di successo dell’API degli ordini",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

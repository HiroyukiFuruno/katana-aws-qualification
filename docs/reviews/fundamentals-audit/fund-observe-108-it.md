## fund-observe-108
- locale: it
- revision: 2
- correct: B
- asset SHA: ba3a4f471f1dbbd336d74f911d92a0fac85b2161c7ec294043755d2165f48c89
- question SHA: 478c08937cb77058a59577212a60ed7ad8cecb6b63278ed59fde7791d78e8794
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
- condition-change: 条件変更: SLO対象を変えてもobjectiveとservice-level indicatorを混同しない。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Verificare se non è arrivata alcuna richiesta di ordine o se il processo di misurazione si è arrestato",
      "explanation": "Entrambe le situazioni possono impedire il recupero delle metriche."
    },
    {
      "id": "B",
      "text": "Considerare normale il periodo in cui non è possibile recuperare le metriche e non verificarne la causa",
      "explanation": "Se la misurazione si è arrestata, il problema passerà inosservato."
    },
    {
      "id": "C",
      "text": "Controllare il numero di richieste aggregato tramite un altro percorso e lo stato operativo del processo di misurazione",
      "explanation": "Separare i percorsi di osservazione consente di distinguere tra uno stato senza richieste e uno stato in cui la misurazione si è arrestata."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-observe-108",
  "objectiveId": "objectives",
  "prompt": "La persona che monitora il tasso di successo dell’API degli ordini nota che non è possibile recuperare le metriche durante un determinato periodo. Scegli un modo errato di gestire questo periodo.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "objectives",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch: obiettivi a livello di servizio (SLO)",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "Periodi in cui non è possibile recuperare le metriche",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

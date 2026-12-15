## fund-observe-106
- locale: ko
- revision: 2
- correct: B,E
- asset SHA: aa2931aaefe9bb9befedb16d1255ee0efb23daf142cd6ab71009b17992200867
- question SHA: 17eba623f511b9d40cb106da395050f17a7bf291eb7b039df5733bd2a33bdf9b
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: alarm thresholdを変えてもmetric period/statisticとSLO目標を整合させる。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "평균 응답 시간이 변하지 않았으므로 느린 요청이 없다고 판단한다",
      "explanation": "일부 요청의 큰 지연은 평균값만으로는 보이지 않을 수 있습니다."
    },
    {
      "id": "B",
      "text": "동일한 API 작업을 대상으로 길이가 같은 집계 기간의 p95 응답 시간을 비교한다",
      "explanation": "비교 조건을 동일하게 맞추면 느린 요청의 변화를 추적할 수 있습니다."
    },
    {
      "id": "C",
      "text": "CPU 사용률로 응답 시간을 추정하고 실제 응답 시간은 측정하지 않는다",
      "explanation": "내부 리소스 사용률만으로는 사용자가 기다린 시간을 파악할 수 없습니다."
    },
    {
      "id": "D",
      "text": "작업이나 집계 기간이 다른 p95 값을 직접 비교한다",
      "explanation": "비교 조건의 차이가 값의 차이로 보일 수 있습니다."
    },
    {
      "id": "E",
      "text": "같은 시간대의 요청 수와 처리 대기 중인 항목 수도 확인한다",
      "explanation": "부하나 처리 능력이 원인 후보인지 판단할 수 있습니다."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-106",
  "objectiveId": "golden-signals",
  "prompt": "주문 API의 평균 응답 시간은 지난주와 비슷하지만 일부 사용자가 느리다고 보고했습니다. 담당자가 영향과 원인을 조사할 방법을 두 가지 선택하세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch: 통계 정의",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "일부 느린 요청 분석",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

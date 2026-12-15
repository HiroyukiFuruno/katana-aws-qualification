## fundamentals.observability.checkpoint.golden-signals.v1
- locale: ko
- revision: 3
- correct: D,A
- asset SHA: aa2931aaefe9bb9befedb16d1255ee0efb23daf142cd6ab71009b17992200867
- question SHA: 382fb12887bef7e0bb0596cca747336d7ec8a687b7b2ce2aaed679ee07cd33c8
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://sre.google/sre-book/monitoring-distributed-systems/=>https://sre.google/sre-book/monitoring-distributed-systems/
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。 AWS補助資料本文でCloudWatch metric/statistic、X-Ray traceの直接事実を確認し、golden signal分類・シナリオ選択は適用推論として区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: golden signalを変えても latency/traffic/errors/saturation の意味を個別に測定する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.golden-signals.v1",
  "sectionId": "golden-signals",
  "objectiveId": "golden-signals",
  "category": "fundamentals.observability",
  "revision": 3,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "title": "응답 시간, 오류, 부하 및 처리 용량 관찰",
  "prompt": "주문 API 사용자가 기다리는 시간이 길어지고 서버의 처리 대기열도 증가하고 있습니다. 운영 담당자가 응답 시간과 처리 용량의 여유를 조사할 때 확인할 관점을 두 가지 고르세요.",
  "choices": [
    {
      "id": "A",
      "text": "포화도",
      "explanation": "대기열이 늘어나는 것은 처리 용량이 한계에 가까워졌음을 나타낼 수 있습니다."
    },
    {
      "id": "B",
      "text": "트래픽 양",
      "explanation": "요청량은 알 수 있지만 처리 용량에 여유가 얼마나 남았는지는 별도로 조사해야 합니다."
    },
    {
      "id": "C",
      "text": "오류율",
      "explanation": "처리 실패 비율과 응답까지 걸리는 시간은 서로 다른 지표입니다."
    },
    {
      "id": "D",
      "text": "응답 시간",
      "explanation": "사용자가 응답을 기다린 시간을 측정할 수 있습니다."
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "Amazon CloudWatch: 통계 정의",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "learning": {
    "reason": "대기열이 늘어나는 것은 처리 용량이 한계에 가까워졌음을 나타낼 수 있습니다. 사용자가 응답을 기다린 시간을 측정할 수 있습니다.",
    "concept": "응답 시간과 오류로 사용자에게 미친 영향을 측정합니다."
  }
}
```

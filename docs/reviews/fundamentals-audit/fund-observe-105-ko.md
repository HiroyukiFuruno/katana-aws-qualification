## fund-observe-105
- locale: ko
- revision: 2
- correct: A
- asset SHA: aa2931aaefe9bb9befedb16d1255ee0efb23daf142cd6ab71009b17992200867
- question SHA: 2c0b7743d36810d86d207afac404ee2a34586bd3565c2c8a54a4991e827ef177
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html|https://docs.aws.amazon.com/ja_jp/xray/latest/devguide/xray-concepts.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogsConcepts.html|https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html=>https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_concepts.html|https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogsConcepts.html=>https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/CloudWatchLogsConcepts.html|https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html=>https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。 AWS補助資料本文でCloudWatch metric/statistic、X-Ray traceの直接事実を確認し、golden signal分類・シナリオ選択は適用推論として区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: metricの分布を変えても平均だけでtail latencyを判断せず、percentile等を比較する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "CPU 사용률 상승이 원인이라고 단정하고 다른 메트릭은 확인하지 않는다.",
      "explanation": "요청량 증가 등으로 두 현상이 모두 발생했을 가능성이 있습니다."
    },
    {
      "id": "B",
      "text": "같은 시간대의 요청 수와 작업별 응답 시간을 확인한다.",
      "explanation": "부하의 변화와 영향을 받은 작업을 확인할 수 있습니다."
    },
    {
      "id": "C",
      "text": "로그와 트레이스에서 종속 항목의 오류나 시간 초과를 조사한다.",
      "explanation": "다른 원인이 있는지 판단하는 자료가 됩니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-observe-105",
  "objectiveId": "golden-signals",
  "prompt": "낮 시간대의 주문 API에서 CPU 사용률과 HTTP 5xx 오류 건수가 동시에 증가했습니다. 원인을 조사할 때 처음 취할 대응으로 잘못된 것을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch: 통계 정의",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "CPU 사용률과 오류의 관계",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

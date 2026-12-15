## fund-observe-101
- locale: ko
- revision: 3
- correct: A
- asset SHA: aa2931aaefe9bb9befedb16d1255ee0efb23daf142cd6ab71009b17992200867
- question SHA: 2c63733a188a2568049d5afc815de5c85f0eff55dbcd10039ad144fe1ce29ce4
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: metricを別名へ変えても時系列値と統計期間を区別し、単一ログ行の断定へ置き換えない。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "정오 시간대의 분당 요청 수.",
      "explanation": "같은 작업을 같은 집계 간격으로 측정하면 유입량의 추이를 비교할 수 있습니다."
    },
    {
      "id": "B",
      "text": "한 주문 요청이 거친 서비스의 순서.",
      "explanation": "트레이스로 처리 경로를 확인할 수 있지만 유입량 추이를 집계한 것은 아닙니다."
    },
    {
      "id": "C",
      "text": "어떤 요청에서 발생한 예외 메시지.",
      "explanation": "로그로 특정 실패를 조사할 수 있지만 모든 요청의 유입량은 알 수 없습니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-observe-101",
  "objectiveId": "signals",
  "prompt": "주문 API 운영 담당자는 어제와 오늘의 정오 시간대에 API로 들어온 요청 수가 어떻게 변했는지 동일한 시간 간격으로 비교합니다. 그래프에 표시할 메트릭을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch 메트릭 사용",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/working_with_metrics.html"
  },
  "title": "요청 유입량 비교하기",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

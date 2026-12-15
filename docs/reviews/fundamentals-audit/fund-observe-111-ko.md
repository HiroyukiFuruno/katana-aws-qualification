## fund-observe-111
- locale: ko
- revision: 3
- correct: A,D
- asset SHA: aa2931aaefe9bb9befedb16d1255ee0efb23daf142cd6ab71009b17992200867
- question SHA: 61a97f62e007d4f9e6d742eced4779064b3d25138a6f2370eec8e8deabc43a05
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "CPU 사용률이 낮아졌다는 사실만으로 사용자 대기 시간도 줄었다고 판단한다.",
      "explanation": "사용자가 기다린 시간과 오류율을 측정하여 실제 영향을 확인합니다."
    },
    {
      "id": "B",
      "text": "변경 전후에 대상 작업, 집계 기간의 길이, 부하를 동일하게 유지하면서 응답 시간과 오류율을 비교한다.",
      "explanation": "비교 조건을 동일하게 유지하면 변경의 영향을 조사하기 쉽습니다."
    },
    {
      "id": "C",
      "text": "RDS Proxy의 DatabaseConnectionsBorrowLatency를 변경 전후로 비교하여 프록시가 데이터베이스 연결을 가져오는 데 걸리는 시간이 짧아졌는지 조사한다.",
      "explanation": "이 지표는 RDS Proxy가 데이터베이스 연결을 가져올 때까지 걸린 시간을 마이크로초 단위로 나타냅니다. 주문 API의 응답 시간은 별도로 측정합니다."
    },
    {
      "id": "D",
      "text": "연결 대기와 응답 지연이 동시에 발생했다는 사실만을 근거로 모든 환경의 설정을 한 번에 변경한다.",
      "explanation": "동시에 변화가 발생했다는 사실만으로는 원인을 확정할 수 없습니다. 일부 환경에서 검증하면 영향을 줄일 수 있습니다."
    },
    {
      "id": "E",
      "text": "변경 조건, 결과, 아직 알 수 없는 점을 기록한다.",
      "explanation": "나중에 판단의 근거를 확인할 수 있고, 다음 조사에서도 동일한 조건을 재현할 수 있습니다."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-111",
  "objectiveId": "improvement",
  "prompt": "주문 API는 Amazon RDS Proxy를 통해 Amazon RDS for PostgreSQL에 연결됩니다. 주문 확정이 느려졌으며, 운영 담당자는 RDS Proxy가 데이터베이스 연결을 대여하기 전의 대기 시간이 원인일 수 있다고 의심하고 있습니다. RDS Proxy 연결 풀 설정을 일부 환경에서만 변경하는 경우, 효과를 검증하는 방법으로 잘못된 것 두 가지를 고르십시오.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon RDS Proxy 지표",
    "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html"
  },
  "title": "데이터베이스 연결 풀 검증",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

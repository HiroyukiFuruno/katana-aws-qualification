## fund-observe-104
- locale: ko
- revision: 2
- correct: D
- asset SHA: aa2931aaefe9bb9befedb16d1255ee0efb23daf142cd6ab71009b17992200867
- question SHA: 12ba9550b895782d51ee8f23d1601a85f7773900aeda6b874bcdd338287166e6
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: statisticを平均からp99等へ変えてもperiodと集計方法を明示する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "응답 시간을 통해 처리에 걸린 시간을 알 수 있습니다.",
      "explanation": "사용자가 기다린 시간을 파악하는 지표입니다."
    },
    {
      "id": "B",
      "text": "오류를 통해 처리 실패 건수와 실패율을 조사합니다.",
      "explanation": "실패 건수와 실패율은 모두 오류를 확인하는 지표입니다."
    },
    {
      "id": "C",
      "text": "트래픽을 통해 일정 시간 동안 도착한 요청량을 조사합니다.",
      "explanation": "서비스에 가해진 부하를 파악할 수 있습니다."
    },
    {
      "id": "D",
      "text": "포화도는 HTTP 요청이 성공한 비율을 의미합니다.",
      "explanation": "포화도는 CPU 또는 처리 능력이 한계에 얼마나 가까운지를 나타냅니다. 성공률은 별도로 계산합니다."
    }
  ],
  "correct": [
    "D"
  ],
  "id": "fund-observe-104",
  "objectiveId": "golden-signals",
  "prompt": "주문 API 운영 팀이 응답 시간, 오류, 트래픽, 포화도를 모니터링 항목으로 선택했습니다. 각각의 역할에 대해 잘못 설명한 것을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "golden-signals",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch: 통계 정의",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/Statistics-definitions.html"
  },
  "title": "네 가지 관점의 역할",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

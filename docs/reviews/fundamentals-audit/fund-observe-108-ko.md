## fund-observe-108
- locale: ko
- revision: 2
- correct: B
- asset SHA: aa2931aaefe9bb9befedb16d1255ee0efb23daf142cd6ab71009b17992200867
- question SHA: 8aac7d07c636b5894f7b21926979c2a38bde1f0579811813ef5390a2b2f0f8d0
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "주문 요청이 들어오지 않은 것인지 측정 프로세스가 중단된 것인지 조사한다",
      "explanation": "두 경우 모두 메트릭을 가져오지 못할 수 있습니다."
    },
    {
      "id": "B",
      "text": "메트릭을 가져올 수 없는 시간대를 정상으로 간주하고 원인을 확인하지 않는다",
      "explanation": "측정이 중단된 경우 문제를 그대로 놓치게 됩니다."
    },
    {
      "id": "C",
      "text": "다른 경로로 집계한 요청 수와 측정 프로세스의 작동 상태를 확인한다",
      "explanation": "관측 경로를 분리하면 요청이 없는 상태와 측정이 중단된 상태를 구분할 수 있습니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-observe-108",
  "objectiveId": "objectives",
  "prompt": "주문 API 성공률을 모니터링하는 담당자가 특정 시간대에만 메트릭을 가져올 수 없다는 사실을 발견했습니다. 이 시간대를 처리하는 방법 중 잘못된 한 가지를 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "objectives",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch: 서비스 수준 목표(SLO)",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "메트릭을 가져올 수 없는 시간대",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

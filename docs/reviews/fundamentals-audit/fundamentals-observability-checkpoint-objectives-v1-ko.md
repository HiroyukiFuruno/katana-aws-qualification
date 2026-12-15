## fundamentals.observability.checkpoint.objectives.v1
- locale: ko
- revision: 3
- correct: A,B
- asset SHA: aa2931aaefe9bb9befedb16d1255ee0efb23daf142cd6ab71009b17992200867
- question SHA: 0d579b9dd216e1b2e70b4001a416a92064595e8e2c545c9cb9fa0e07871daeaa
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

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
  "title": "품질 지표와 목표 정하기",
  "prompt": "주문 API 운영 팀은 CloudWatch를 사용하여 요청별 성공 여부를 판단하고 성공률 99.9% 이상을 목표로 하는 SLO를 설정합니다. 성공률과 목표 달성 여부를 판단하는 데 필요한 항목을 두 개 선택하세요.",
  "choices": [
    {
      "id": "A",
      "text": "집계 대상 작업과 성공으로 계산할 응답",
      "explanation": "범위와 성공 조건을 정해 두면 다른 팀원도 같은 방법으로 성공률을 계산할 수 있습니다."
    },
    {
      "id": "B",
      "text": "99.9%라는 목표 값과 대상 요청을 집계하는 기간",
      "explanation": "요청 단위 SLO에서는 어느 기간의 요청을 집계할지, 그리고 그 비율이 어떤 목표 값을 충족해야 하는지 확인합니다."
    },
    {
      "id": "C",
      "text": "표시할 SLO 이름만",
      "explanation": "이름을 정해도 품질 측정 방법이나 목표 달성 조건은 정해지지 않습니다."
    },
    {
      "id": "D",
      "text": "알림 수신 대상만",
      "explanation": "알림 수신 대상은 달성도를 계산하는 데 필요한 조건이 아닙니다."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "Amazon CloudWatch: 서비스 수준 목표(SLO)",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "learning": {
    "reason": "범위와 성공 조건을 정해 두면 다른 팀원도 같은 방법으로 성공률을 계산할 수 있습니다. 목표를 평가하려면 비율과 대상 요청을 집계하는 기간이 모두 필요합니다.",
    "concept": "SLI는 측정하는 값이고, SLO는 해당 값에 대해 달성하려는 목표입니다."
  }
}
```

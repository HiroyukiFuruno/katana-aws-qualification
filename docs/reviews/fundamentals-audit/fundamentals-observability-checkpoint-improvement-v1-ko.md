## fundamentals.observability.checkpoint.improvement.v1
- locale: ko
- revision: 2
- correct: C
- asset SHA: aa2931aaefe9bb9befedb16d1255ee0efb23daf142cd6ab71009b17992200867
- question SHA: a5c90d38d616eb64fd44371230b92026196fe51436e646da387df09c04d8a3cd
- source URLs: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS URL: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- display URL: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- display sources: https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html=>https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: trace結果を変えても観測結果から改善仮説を作り再測定する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.improvement.v1",
  "sectionId": "improvement",
  "objectiveId": "improvement",
  "category": "fundamentals.observability",
  "revision": 2,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "title": "원인에 대한 가설을 세우고 대책의 효과를 측정하기",
  "prompt": "운영 담당자가 주문 API를 프로덕션에 배포한 후 응답 시간이 늘어났습니다. 이번 배포가 원인인지 확인하는 방법으로 가장 적절한 것을 하나 선택하세요.",
  "choices": [
    {
      "id": "A",
      "text": "배포 직후 느려진 시점에 원인을 확정하기",
      "explanation": "같은 시간대에 요청량이나 종속 서비스의 상태가 변경되었을 가능성도 있습니다."
    },
    {
      "id": "B",
      "text": "지연 시간 메트릭을 제거하고 모니터링 화면을 정상으로 되돌리기",
      "explanation": "표시가 바뀌어도 사용자의 대기 시간이 짧아지지는 않습니다."
    },
    {
      "id": "C",
      "text": "부하와 집계 조건을 동일하게 맞춰 변경 전후를 비교하고 로그와 트레이스도 확인하기",
      "explanation": "비교 조건을 동일하게 유지하면 변경의 영향과 다른 요인을 구분할 수 있습니다."
    },
    {
      "id": "D",
      "text": "한 번의 메트릭만으로 응답 시간 목표를 변경하기",
      "explanation": "그 상태가 얼마나 지속되는지 조사하기 전에 목표를 변경해도 원인은 알 수 없습니다."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS X-Ray: 트레이스",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "learning": {
    "reason": "비교 조건을 동일하게 유지하면 변경의 영향과 다른 요인을 구분할 수 있습니다.",
    "concept": "가설은 범위를 좁혀 검증합니다."
  }
}
```

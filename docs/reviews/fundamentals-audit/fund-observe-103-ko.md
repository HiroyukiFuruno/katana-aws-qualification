## fund-observe-103
- locale: ko
- revision: 2
- correct: C
- asset SHA: aa2931aaefe9bb9befedb16d1255ee0efb23daf142cd6ab71009b17992200867
- question SHA: 69c3bdfa96d90b4b64c465b5cfae5ffc35c1bf2825f33f1a80ee82db6ab5265e
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html=>https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: latency/error/trafficを変えても複数signalを関連付け、原因と症状を分ける。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "처음 발견한 로그 한 줄만으로 모든 실패의 원인을 확정한다.",
      "explanation": "기록 하나만으로는 문제의 범위나 다른 원인을 알 수 없습니다."
    },
    {
      "id": "B",
      "text": "트레이스 하나에서 하루 전체의 요청 수를 추정하고 조사를 종료한다.",
      "explanation": "트레이스 하나로는 전체 요청 수를 알 수 없습니다."
    },
    {
      "id": "C",
      "text": "시간대별 오류율을 확인한 다음 해당 시간대의 로그와 트레이스를 대조한다.",
      "explanation": "메트릭으로 범위를 좁힌 다음 같은 시간대의 개별 데이터를 사용해 원인을 조사합니다."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-observe-103",
  "objectiveId": "signals",
  "prompt": "주문 API에서 간헐적으로 오류가 발생하고 있습니다. 이상이 발생한 시간대를 좁히고 실패한 요청을 추적하는 절차로 적절한 것을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Well-Architected Framework: 기본 관측성",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "title": "이상 시간대에서 로그와 트레이스로",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

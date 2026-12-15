## fundamentals.observability.checkpoint.signals.v1
- locale: ko
- revision: 2
- correct: B
- asset SHA: aa2931aaefe9bb9befedb16d1255ee0efb23daf142cd6ab71009b17992200867
- question SHA: 92550eb3dd1dc28c9dcfc21423cbfbf5f6b1be77b8608d156891518f84426359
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: 障害種別を変えてもmetrics/logs/tracesを目的別に関連付ける。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.signals.v1",
  "sectionId": "signals",
  "objectiveId": "signals",
  "category": "fundamentals.observability",
  "revision": 2,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "title": "이상을 찾고 단일 요청 추적하기",
  "prompt": "주문 API 운영 담당자는 응답이 느렸던 한 요청에 대해 재고 서비스와 결제 서비스 중 어느 쪽에 더 많은 시간이 걸렸는지 조사합니다. 사용할 데이터로 가장 적절한 것을 하나 고르세요.",
  "choices": [
    {
      "id": "A",
      "text": "주문 API의 1시간 평균 응답 시간",
      "explanation": "집계된 값만으로는 특정 요청에서 각 서비스에 걸린 시간을 알 수 없습니다."
    },
    {
      "id": "B",
      "text": "대상 요청의 트레이스와 각 호출에 걸린 시간",
      "explanation": "트레이스는 한 요청의 경로를 따라 각 처리 단계에 걸린 시간을 기록합니다."
    },
    {
      "id": "C",
      "text": "주문 API가 시작될 때의 로그 한 줄",
      "explanation": "시작 시 기록은 대상 요청의 처리 시간을 보여 주지 않습니다."
    },
    {
      "id": "D",
      "text": "주문 API의 SLO 이름",
      "explanation": "SLO 이름만으로는 개별 호출을 확인할 수 없습니다."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS Well-Architected Framework: 기본 관측 가능성",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "learning": {
    "reason": "트레이스는 한 요청의 경로를 따라 각 처리 단계에 걸린 시간을 기록합니다.",
    "concept": "메트릭으로 이상의 범위를 좁힙니다."
  }
}
```

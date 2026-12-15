## fund-observe-102
- locale: ko
- revision: 2
- correct: B
- asset SHA: aa2931aaefe9bb9befedb16d1255ee0efb23daf142cd6ab71009b17992200867
- question SHA: afc7517c40adb7ca82351867752cca30e3480e2fcc42b4148e233e556241ad0c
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
- condition-change: 条件変更: serviceを変えてもmetrics/logs/tracesを目的別に使い、単一signalだけで診断完了としない。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "API 서버의 평균 CPU 사용률",
      "explanation": "CPU 사용률만으로는 특정 요청에서 호출 대상별로 걸린 시간을 알 수 없습니다."
    },
    {
      "id": "B",
      "text": "요청 트레이스에 기록된 호출별 시작 시간과 처리 시간",
      "explanation": "대상 요청을 따라가 각 서비스에서 무엇이 느렸는지 확인할 수 있습니다."
    },
    {
      "id": "C",
      "text": "팀이 정한 응답 시간 목표값",
      "explanation": "목표값은 품질 기준이며 실제 호출 시간의 기록이 아닙니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-observe-102",
  "objectiveId": "signals",
  "prompt": "주문 API가 느려서 운영 담당자가 한 주문에서 어떤 종속 서비스 호출에 시간이 걸렸는지 조사합니다. 적절한 데이터를 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Well-Architected Framework: 기본 관측성",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "title": "느린 호출 식별",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

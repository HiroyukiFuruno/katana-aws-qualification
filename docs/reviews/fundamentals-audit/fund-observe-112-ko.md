## fund-observe-112
- locale: ko
- revision: 2
- correct: C,E
- asset SHA: aa2931aaefe9bb9befedb16d1255ee0efb23daf142cd6ab71009b17992200867
- question SHA: 16051005339eccb594e76faa1b367edc93a75d0ecffb3e6241cb49d935a1f246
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: trace samplingを変えても欠落を前提にし、metric/logsと組み合わせて診断する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "요청량, 종속 서비스의 상태, 대상 작업의 트레이스를 확인하여 가능한 원인의 범위를 좁힙니다.",
      "explanation": "여러 데이터를 비교하면 가능한 원인을 검증할 수 있습니다."
    },
    {
      "id": "B",
      "text": "동일한 API 작업에 대해 조건을 맞춘 상태에서 변경 전후의 오류율과 응답 시간을 비교합니다.",
      "explanation": "사용자에게 미친 영향이 개선되었는지 확인할 수 있습니다."
    },
    {
      "id": "C",
      "text": "CPU 사용률과 5xx 오류가 같은 시간대에 증가했다는 이유만으로 CPU 부하를 유일한 원인으로 간주합니다.",
      "explanation": "요청량과 같은 다른 요인이 두 지표 모두에 영향을 주었을 가능성이 있습니다."
    },
    {
      "id": "D",
      "text": "일부 환경에서 완화 조치를 시험하고, 해당 변경으로 이상 현상이 줄어드는지 측정합니다.",
      "explanation": "영향을 제한하면서 완화 조치가 효과가 있었는지 조사할 수 있습니다."
    },
    {
      "id": "E",
      "text": "집계 기간이나 API 작업이 달라도 변경 전후의 SLO 달성률을 그대로 비교합니다.",
      "explanation": "기간이나 작업이 다르면 평가 대상 요청도 달라지므로, 차이가 완화 조치의 효과 때문인지 판단하기 어렵습니다."
    }
  ],
  "correct": [
    "C",
    "E"
  ],
  "id": "fund-observe-112",
  "objectiveId": "improvement",
  "prompt": "주문 API 담당자는 HTTP 5xx 오류 수와 CPU 사용률이 모두 증가한 것을 확인했습니다. 원인을 조사하고 완화 조치의 효과를 확인하는 방법 중 잘못된 대응을 두 가지 고르세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray: 트레이스",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "CPU 부하 완화 조치 평가",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

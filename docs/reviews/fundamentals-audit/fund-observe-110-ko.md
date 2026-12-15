## fund-observe-110
- locale: ko
- revision: 2
- correct: B,E
- asset SHA: aa2931aaefe9bb9befedb16d1255ee0efb23daf142cd6ab71009b17992200867
- question SHA: ef3a99af56acab475cf5249db076b9bfb1558c526dde8623c328a216af283343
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
- condition-change: 条件変更: distributed pathを変えてもtrace contextを伝播し、ログ単独で全経路を推測しない。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "발생 시간, 대상 작업, 사용자에게 미친 영향 및 직전에 변경된 내용을 기록합니다.",
      "explanation": "나중에 동일한 조건에서 로그와 지표를 확인할 수 있습니다."
    },
    {
      "id": "B",
      "text": "하나의 지표가 동시에 변경되었다는 이유만으로 해당 지표를 원인으로 확정합니다.",
      "explanation": "동시에 변경되었다는 사실만으로는 원인과 결과의 관계를 알 수 없습니다."
    },
    {
      "id": "C",
      "text": "관측 데이터와 시스템 구성에서 가능한 원인 후보를 세웁니다.",
      "explanation": "가능한 원인과 다음에 확인할 데이터를 연결할 수 있습니다."
    },
    {
      "id": "D",
      "text": "각 후보가 맞다면 무엇이 기록될지 생각한 후 로그와 트레이스를 대조합니다.",
      "explanation": "증거를 사용하여 원인 후보를 비교할 수 있습니다."
    },
    {
      "id": "E",
      "text": "처음의 판단에 맞지 않는 결과를 제외하고 원인 후보를 재검토하지 않습니다.",
      "explanation": "판단에 맞지 않는 결과도 가설을 수정하는 자료가 됩니다."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-observe-110",
  "objectiveId": "improvement",
  "prompt": "주문 API에서 간헐적으로 시간 초과가 발생하고 있습니다. 담당자가 장애 원인을 조사할 때 잘못된 조치를 두 가지 선택하세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS X-Ray: 트레이스",
    "url": "https://docs.aws.amazon.com/xray/latest/devguide/xray-concepts.html"
  },
  "title": "장애 가설 검증",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

## fund-observe-103
- locale: zh-TW
- revision: 2
- correct: C
- asset SHA: 24a342dfa982d4a4aed458ab16f85289cc8a652ce4a84b0db6f39b1aaa9e223a
- question SHA: 2e7ec9ed55698b55399aa633bc48da3c341cadc9470cd3bd6007cf933fe1b7a9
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "僅根據最先找到的一行日誌，確定所有失敗的原因。",
      "explanation": "僅憑一筆記錄無法了解問題範圍或其他可能的原因。"
    },
    {
      "id": "B",
      "text": "根據一筆追蹤記錄估算全天的請求總數，然後結束調查。",
      "explanation": "一筆追蹤記錄無法表示請求總數。"
    },
    {
      "id": "C",
      "text": "按小時查看錯誤率，然後比對該時間範圍的日誌與追蹤記錄。",
      "explanation": "使用指標縮小範圍，再利用相同時間範圍的個別資料調查原因。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-observe-103",
  "objectiveId": "signals",
  "prompt": "訂單 API 間歇性發生錯誤。請選擇一項適當的程序，用於縮小異常發生的時間範圍並追蹤失敗的請求。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Well-Architected Framework：基本可觀測性",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "title": "從異常時間定位日誌與追蹤記錄",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

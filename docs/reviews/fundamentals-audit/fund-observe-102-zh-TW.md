## fund-observe-102
- locale: zh-TW
- revision: 2
- correct: B
- asset SHA: 24a342dfa982d4a4aed458ab16f85289cc8a652ce4a84b0db6f39b1aaa9e223a
- question SHA: 2bbdf1ddab495eb64920121a21a7d75f2c953bfd4a4283d064defbc7d112b5e8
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "API 伺服器的平均 CPU 使用率",
      "explanation": "CPU 使用率無法顯示特定請求在各個呼叫目標上耗費的時間。"
    },
    {
      "id": "B",
      "text": "請求追蹤中記錄的每次呼叫開始時間和處理時間",
      "explanation": "可以追蹤目標請求，並確認哪個服務中的處理較慢。"
    },
    {
      "id": "C",
      "text": "團隊設定的回應時間目標值",
      "explanation": "目標值是品質標準，而不是實際呼叫時間的記錄。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-observe-102",
  "objectiveId": "signals",
  "prompt": "訂單 API 速度緩慢，營運人員要調查一筆訂單中是哪個相依服務的呼叫耗費了時間。請選擇一種適當的資料。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "signals",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Well-Architected Framework：基本可觀測性",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "title": "找出緩慢的呼叫",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

## fundamentals.observability.checkpoint.signals.v1
- locale: zh-TW
- revision: 2
- correct: B
- asset SHA: 24a342dfa982d4a4aed458ab16f85289cc8a652ce4a84b0db6f39b1aaa9e223a
- question SHA: 38684d0e244d60fb02e26b2fa1d84088c2854c86aa9fa790775c6bef9dbd9bc0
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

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
  "title": "找出異常並追蹤單一請求",
  "prompt": "訂單 API 的營運人員要調查一個回應緩慢的請求，以確認庫存服務和付款服務中哪一個耗時較長。請選出最適合使用的資料。",
  "choices": [
    {
      "id": "A",
      "text": "訂單 API 一小時內的平均回應時間",
      "explanation": "彙總值無法顯示某個特定請求在每項服務上耗費的時間。"
    },
    {
      "id": "B",
      "text": "目標請求的追蹤，以及每次呼叫所耗費的時間",
      "explanation": "追蹤會沿著單一請求的路徑記錄每個處理步驟的時間。"
    },
    {
      "id": "C",
      "text": "訂單 API 啟動時的一行日誌",
      "explanation": "啟動記錄不會顯示目標請求的處理時間。"
    },
    {
      "id": "D",
      "text": "訂單 API 的 SLO 名稱",
      "explanation": "僅憑 SLO 名稱無法檢查個別呼叫。"
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS Well-Architected Framework：基礎可觀測性",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/implement-observability.html"
  },
  "learning": {
    "reason": "追蹤會沿著單一請求的路徑記錄每個處理步驟的時間。",
    "concept": "使用指標縮小異常的範圍。"
  }
}
```

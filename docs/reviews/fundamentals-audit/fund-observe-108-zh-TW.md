## fund-observe-108
- locale: zh-TW
- revision: 2
- correct: B
- asset SHA: 24a342dfa982d4a4aed458ab16f85289cc8a652ce4a84b0db6f39b1aaa9e223a
- question SHA: ebea2a198ce8e890b3b404348b06cbeef869ecad8a1fc8a83c9d2d8b727a58de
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: SLO対象を変えてもobjectiveとservice-level indicatorを混同しない。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "調查是沒有訂單請求到達，還是測量處理停止了",
      "explanation": "這兩種情況都可能導致無法取得指標。"
    },
    {
      "id": "B",
      "text": "將無法取得指標的時段視為正常，不確認原因",
      "explanation": "如果測量已停止，這樣會讓問題一直未被發現。"
    },
    {
      "id": "C",
      "text": "檢查透過其他路徑彙總的請求數，以及測量處理的執行狀態",
      "explanation": "分開觀測路徑後，可以區分沒有請求的狀態和測量已停止的狀態。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-observe-108",
  "objectiveId": "objectives",
  "prompt": "監控訂單 API 成功率的負責人發現，只有在某個時段無法取得指標。請選擇一種錯誤的處理方式。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "objectives",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch：服務層級目標（SLO）",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "無法取得指標的時段",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

## fund-observe-109
- locale: zh-TW
- revision: 3
- correct: A,D
- asset SHA: 24a342dfa982d4a4aed458ab16f85289cc8a652ce4a84b0db6f39b1aaa9e223a
- question SHA: ebc8ddbd7e38e90f7296dabaee2e649e2ce853b2d94dabf3a99f6892141452ae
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
- condition-change: 条件変更: latency SLOへ変えても測定範囲・window・error budgetを明示する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "決定訂單確認操作的哪些結果計為成功，以及成功率的目標值和評估期間。",
      "explanation": "這會明確哪些內容要計入分母和分子，以及要將哪個期間的結果與目標比較。"
    },
    {
      "id": "B",
      "text": "將日曆月的結果和最近 28 天的結果視為相同期間的結果。",
      "explanation": "開始日期和結束日期不同，所包含的請求也可能不同。"
    },
    {
      "id": "C",
      "text": "只設定通知負責人，不決定通知後的檢查程序。",
      "explanation": "即使收到通知，也無法判斷首先要檢查什麼。"
    },
    {
      "id": "D",
      "text": "決定資料未送達時，是沒有訂單還是測量停止的區分程序，讓負責人收到通知後即可依此程序處理。",
      "explanation": "單憑資料缺失無法判斷成功率是否達標。區分沒有訂單與監測中斷，有助於負責人決定下一步措施。"
    },
    {
      "id": "E",
      "text": "不統計目標請求的總數，只根據成功請求數判斷是否達到目標。",
      "explanation": "只憑成功請求數無法計算成功率。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-109",
  "objectiveId": "objectives",
  "prompt": "訂單 API 的營運人員使用 Amazon CloudWatch Application Signals 的請求型 SLO，評估訂單確認請求中成功請求的比例是否達到目標。負責人希望即使測量資料中斷也能採取行動。請選擇兩項用於設計 SLO 與警示運作的處理方式。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "objectives",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon CloudWatch 服務層級目標",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "設計訂單 API 的 SLO 與警示",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```

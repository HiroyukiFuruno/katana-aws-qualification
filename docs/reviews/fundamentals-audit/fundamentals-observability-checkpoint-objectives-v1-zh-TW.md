## fundamentals.observability.checkpoint.objectives.v1
- locale: zh-TW
- revision: 3
- correct: A,B
- asset SHA: 24a342dfa982d4a4aed458ab16f85289cc8a652ce4a84b0db6f39b1aaa9e223a
- question SHA: 15ce352b1aef784de1a03b97cad7f00d70e41b8f60551ebf8d6b6a78fe95df1d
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: SLO target/windowを変えても objectiveと測定indicatorを分離する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.observability.checkpoint.objectives.v1",
  "sectionId": "objectives",
  "objectiveId": "objectives",
  "category": "fundamentals.observability",
  "revision": 3,
  "version": "2026-11-learning",
  "unitId": "fundamentals.observability",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "title": "決定品質指標與目標",
  "prompt": "訂單 API 的營運團隊使用 CloudWatch 判定每個請求是否成功，並設定以成功率至少達到 99.9% 為目標的 SLO。請選出判定成功率及目標是否達成所需的兩項內容。",
  "choices": [
    {
      "id": "A",
      "text": "要納入彙總的操作，以及哪些回應計為成功",
      "explanation": "確定範圍和成功條件後，其他團隊成員也能以相同方式計算成功率。"
    },
    {
      "id": "B",
      "text": "99.9% 的目標值，以及計算目標請求數量的彙總期間。",
      "explanation": "對於以請求為單位的 SLO，必須確認要彙總哪個期間的請求，以及所得比例必須達到哪個目標值。"
    },
    {
      "id": "C",
      "text": "僅顯示的 SLO 名稱",
      "explanation": "決定名稱並不能決定品質的衡量方式或目標達成條件。"
    },
    {
      "id": "D",
      "text": "僅警示通知目的地",
      "explanation": "通知目的地不是計算達成度所需的條件。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "Amazon CloudWatch：服務層級目標（SLO）",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "learning": {
    "reason": "確定範圍和成功條件後，其他團隊成員也能以相同方式計算成功率。評估目標需要比例，以及彙總目標請求的期間。",
    "concept": "SLI 是要測量的值，SLO 則是希望針對該值達成的目標。"
  }
}
```

## fund-testing-005
- locale: zh-TW
- revision: 2
- correct: B
- asset SHA: 1d49b9773dc4d9e3820c1b80f339d35d51b538996b4f1fb4eca93d451d15b61a
- question SHA: 94b642a08aab3ef1d12b05e4b4587c82601fe9f68cf7b88546704902f11fed28
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- display URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html=>https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: テスト失敗時も結果を隠さず、品質ゲートと原因追跡可能なレポートを維持する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "將執行後的含稅金額儲存為下一次執行的預期值。",
      "explanation": "如果根據實際結果建立預期值，就無法偵測計算缺陷。"
    },
    {
      "id": "B",
      "text": "根據規格固定適用日期與時間、稅率、未稅金額以及預期含稅金額。",
      "explanation": "預先固定包含時間的輸入與預期值後，就能在相同條件下重新執行。"
    },
    {
      "id": "C",
      "text": "將邊界日期與時間的案例合併到一般值中，只確認一個案例。",
      "explanation": "稅率切換的邊界必須作為獨立案例進行確認。"
    },
    {
      "id": "D",
      "text": "發生失敗時不記錄輸入與實際結果，只更新時間後重新執行。",
      "explanation": "這會失去重現條件與調查原因所需的佐證。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-005",
  "objectiveId": "test-design",
  "prompt": "開發人員正在驗證包含稅率切換日期與時間的訂單計算。請選出一項能讓測試可重現的正確做法。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS 持續整合指南",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "稅率變更測試",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

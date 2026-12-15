## fundamentals.testing-quality.checkpoint.test-design.v1
- locale: zh-TW
- revision: 3
- correct: A,B
- asset SHA: 1d49b9773dc4d9e3820c1b80f339d35d51b538996b4f1fb4eca93d451d15b61a
- question SHA: 4845767bae386322fdc5454ceb6354e3218b14f33691f54bb9aa71b50fd56408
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: test dataを変えても局所規則・境界・利用経路の目的を分離して設計する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.test-design.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "決定輸入、前提與預期值，以便能夠重現",
  "prompt": "開發人員對稅率會依適用日期變更的計算進行回歸驗證。請選擇兩個能提高可重現性的組合。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "objectiveId": "test-design",
  "sectionId": "test-design",
  "application": "apply",
  "correct": [
    "A",
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "固定適用日期、稅率、金額與預期值",
      "explanation": "可以在相同條件下重新執行。"
    },
    {
      "id": "B",
      "text": "固定每個日期與時間對應的稅率及預期值對照表",
      "explanation": "可以重現依賴時間的分支。"
    },
    {
      "id": "C",
      "text": "根據執行結果產生預期值",
      "explanation": "無法偵測錯誤。"
    },
    {
      "id": "D",
      "text": "失敗時不儲存輸入與預期值",
      "explanation": "重現所需的資訊會遺失。"
    }
  ],
  "source": {
    "label": "AWS 持續整合指南",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "可以在相同條件下重新執行。可以重現依賴時間的分支。",
    "concept": "可重現的輸入"
  }
}
```

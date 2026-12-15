## fund-cicd-001
- locale: zh-TW
- revision: 4
- correct: A
- asset SHA: 9adc01e4108f16a4895ef671c134040c81512e45ab0aa5099a9a8da42c6a3141
- question SHA: b14dc8e8ab3cabaaba1fb31fb84e4939cf94ca7be5f2b9d0b73655fbadd4e4c9
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html|https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_dev_integ_test_val_chg.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: source/build/test actionを変えてもpipeline stageの順序と自動実行責務を分ける。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "納入提交，並自動執行建置與測試，以快速檢查變更。",
      "explanation": "CI 以提交為起點執行建置與測試，並在早期階段偵測失敗。"
    },
    {
      "id": "B",
      "text": "CI 成功後，生產環境的安全性就會無條件獲得保證。",
      "explanation": "CI 成功表示指定的檢查已成功，並不保證所有生產環境風險都不存在。"
    },
    {
      "id": "C",
      "text": "只確認建置成功，並在部署到生產環境後再執行測試。",
      "explanation": "CI 會執行建置與測試，因此必須避免將失敗傳遞到後續階段。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cicd-001",
  "objectiveId": "cicd-1",
  "prompt": "開發團隊希望在收到訂單 API 的提交後立即快速檢查變更。請選擇一個關於持續整合（CI）的正確說明。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline 概念",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "CI 的作用",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

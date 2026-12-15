## fund-cicd-002
- locale: zh-TW
- revision: 4
- correct: C
- asset SHA: 9adc01e4108f16a4895ef671c134040c81512e45ab0aa5099a9a8da42c6a3141
- question SHA: 2debc6ee5ef6660944f7e36bd4cb5d65fd85528d9d36d8c73ea9e05b4c191557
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
- condition-change: 条件変更: triggerを変えてもsource versionとpipeline executionを追跡し、手動コピーを前提にしない。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "針對每個小型提交執行相同的建置與測試。",
      "explanation": "變更與檢查結果之間的距離越短，就越容易追蹤原因。"
    },
    {
      "id": "B",
      "text": "發生失敗時，檢查日誌、輸入與變更內容，修正後重新執行相同的檢查。",
      "explanation": "這是正確的做法：不要將失敗傳遞到後續階段，並在相同條件下進行確認。"
    },
    {
      "id": "C",
      "text": "不保留失敗日誌，先彙整數週的變更，再手動進行檢查。",
      "explanation": "這是錯誤的做法。差異會變大，也會失去修正依據，因此無法縮小原因範圍。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cicd-002",
  "objectiveId": "cicd-1",
  "prompt": "修改訂單 API 的開發團隊希望縮小整合期間失敗的原因範圍。請選擇一個錯誤的做法。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline 概念",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "追蹤整合失敗的原因",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

## fund-cicd-004
- locale: zh-TW
- revision: 4
- correct: B,E
- asset SHA: 9adc01e4108f16a4895ef671c134040c81512e45ab0aa5099a9a8da42c6a3141
- question SHA: 3e5256ec495f46c481fefda05b1ac47fdfdfafbca97a87d77f98ea8ed17fe85b
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html|https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_dev_integ_test_val_chg.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: 承認者や環境を変えてもmanual approvalを必要箇所へ限定し、無条件自動昇格にしない。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "持續交付會讓經過測試的變更保持在隨時可以發布的狀態。",
      "explanation": "這是對 delivery 的正確說明。"
    },
    {
      "id": "B",
      "text": "持續交付是一種始終無需人工核准即可自動部署到生產環境的方式。",
      "explanation": "這是錯誤的。無需人工核准即可自動部署到生產環境屬於持續部署。"
    },
    {
      "id": "C",
      "text": "持續部署是一種將通過既定品質閘門的變更自動部署到生產環境的方式。",
      "explanation": "這是對 deployment 的正確說明。"
    },
    {
      "id": "D",
      "text": "手動核准不是測試的替代方式，而是可以用來確認影響和監控的決策點。",
      "explanation": "這與題幹中對核准作用的說明一致，是正確的說明。"
    },
    {
      "id": "E",
      "text": "只要設定手動核准，就不需要執行建置和測試。",
      "explanation": "這是錯誤的。核准不能取代自動檢查。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-cicd-004",
  "objectiveId": "cicd-2",
  "prompt": "發布負責人選擇如何將訂單 API 從驗證環境部署到生產環境。關於持續交付和持續部署，請選擇兩項錯誤的說明。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline 核准",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "title": "delivery 與 deployment",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

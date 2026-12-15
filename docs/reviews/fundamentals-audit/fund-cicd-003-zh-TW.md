## fund-cicd-003
- locale: zh-TW
- revision: 4
- correct: B,D
- asset SHA: 9adc01e4108f16a4895ef671c134040c81512e45ab0aa5099a9a8da42c6a3141
- question SHA: 2333fb4997cce02cb119bf65e1330ab0128e6adea560983348acc26a199ce8ef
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
- condition-change: 条件変更: approvalやrollback条件を変えてもproduction promotion前の品質/承認境界を維持する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "由於 CI 已成功，因此不確認監控計畫或下一個品質閘門，就將其部署到生產環境。",
      "explanation": "僅憑 CI 成功並不能保證生產環境的安全性，因此必須評估後續部署條件。"
    },
    {
      "id": "B",
      "text": "將其作為通過既定檢查的候選版本，評估下一個品質閘門和部署條件。",
      "explanation": "CI 結果是用於後續決策的測試佐證。"
    },
    {
      "id": "C",
      "text": "捨棄測試結果，並從相同原始碼為生產環境手動重新建置。",
      "explanation": "這會失去與測試結果的對應關係，並可能改變要部署的構件。"
    },
    {
      "id": "D",
      "text": "不要讓失敗的檢查繼續進入後續階段；確認日誌和變更，修正後重新執行檢查。",
      "explanation": "如此可在早期阻止失敗，並使用相同的檢查確認修正結果。"
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cicd-003",
  "objectiveId": "cicd-1",
  "prompt": "發布負責人使用訂單 API 的 CI 結果，來判斷是否將其部署到下一個環境。請選擇兩項適當的措施。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline 概念",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "使用 CI 結果",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

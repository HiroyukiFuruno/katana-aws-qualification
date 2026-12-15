## fund-cicd-012
- locale: zh-TW
- revision: 5
- correct: B,D
- asset SHA: 9adc01e4108f16a4895ef671c134040c81512e45ab0aa5099a9a8da42c6a3141
- question SHA: f458cb184beaf4ea398ab56e7e8f20f170df27fe7b66ba149abff52c7e1dafe0
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: deployment strategyを変えてもCodeDeploy deployment configurationのtraffic/health条件を確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "將通過測試的相同成品發布到生產環境的一部分，只有在符合預先訂定的標準時才擴大發布範圍。",
      "explanation": "使用相同成品可以維持與驗證結果的一致性。限制發布範圍可以降低異常擴大的可能性。"
    },
    {
      "id": "B",
      "text": "為了依計畫發布，在超過標準後提高可接受錯誤率的上限。",
      "explanation": "觀察到生產部署結果後放寬停止條件，可能讓使用者暴露於超過團隊同意容忍程度的錯誤。"
    },
    {
      "id": "C",
      "text": "事先記錄通過條件、發生失敗時的負責人、日誌儲存位置，以及重新執行的程序。",
      "explanation": "即使負責人變更，也能依照相同程序判斷是否停止及重新執行。"
    },
    {
      "id": "D",
      "text": "刪除測試失敗的日誌和正常運作之發布版本的成品後，再重新發布。",
      "explanation": "這會遺失調查原因所需的記錄，以及可用於復原的成品。"
    },
    {
      "id": "E",
      "text": "若未達到標準，停止擴大發布範圍，修正原因後再以相同條件進行測試。",
      "explanation": "可以依照相同標準確認結果，並判斷是否再次繼續推進。"
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cicd-012",
  "objectiveId": "cicd-4",
  "prompt": "營運人員將新的建置成品部署到生產環境的一部分，並在持續使用通過測試的相同成品時逐步擴大發布範圍，以限制影響。請選出這種部署方式中錯誤的兩項。",
  "requiredChoices": 2,
  "revision": 5,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeDeploy 部署組態",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html"
  },
  "title": "漸進式晉級的運作",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

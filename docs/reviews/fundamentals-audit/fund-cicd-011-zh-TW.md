## fund-cicd-011
- locale: zh-TW
- revision: 4
- correct: A
- asset SHA: 9adc01e4108f16a4895ef671c134040c81512e45ab0aa5099a9a8da42c6a3141
- question SHA: 1cd20f8a084ca3388bfc1864ddd41c296b89d8330f8ef78b9ca43332db6872cb
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: retry/rollbackを変えても失敗を隠さずpipeline stateを記録する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "優先遵守預定時間，部署到生產環境，之後再調查原因。",
      "explanation": "這是錯誤的。品質閘門未達標時，應停止部署到下一個環境，避免擴大影響。"
    },
    {
      "id": "B",
      "text": "停止部署到下一個環境，維持正常版本，並調查失敗原因。",
      "explanation": "未達標時不要進入後續階段，並保留正常版本與測試證據。"
    },
    {
      "id": "C",
      "text": "維持既定條件不變，修正後重新執行相同的測試。",
      "explanation": "正確的處理方式是先修正原因，再依照相同的品質閘門條件進行確認。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cicd-011",
  "objectiveId": "cicd-4",
  "prompt": "驗證環境中的必要測試失敗，且錯誤率也超過了品質閘門的標準。請選出一項對發行負責人而言錯誤的處理方式。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline 階段",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "驗證環境未達到通過標準時",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

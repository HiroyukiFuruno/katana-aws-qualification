## fund-cicd-005
- locale: zh-TW
- revision: 4
- correct: B
- asset SHA: 9adc01e4108f16a4895ef671c134040c81512e45ab0aa5099a9a8da42c6a3141
- question SHA: fa4f294568a3b793fa7fde74c111a8c2770b2cbcf54faca3fd31f1c25bc5e8bb
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: change scopeを変えてもapproval通知と判断記録を保持する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "讓自動化測試變得不必要，只憑核准人的印象繼續推進。",
      "explanation": "手動核准不能取代自動化測試。"
    },
    {
      "id": "B",
      "text": "確認變更影響、變更時段和監控計畫後，再判斷是否繼續推進。",
      "explanation": "可以將手動核准用作部署前負責任的決策點。"
    },
    {
      "id": "C",
      "text": "核准後重新建置生產環境專用的構件。",
      "explanation": "這不是核准的目的，因為這會與經過測試的構件產生差異。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cicd-005",
  "objectiveId": "cicd-2",
  "prompt": "發布負責人將驗證環境中經過測試的 Web 應用程式部署到生產環境。請選擇一項手動核准的適當用法。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline 核准",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "title": "生產前核准",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

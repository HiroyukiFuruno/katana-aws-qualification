## fund-cicd-010
- locale: zh-TW
- revision: 4
- correct: B
- asset SHA: 9adc01e4108f16a4895ef671c134040c81512e45ab0aa5099a9a8da42c6a3141
- question SHA: f47c395fd1ccbcd7a62ab1689196e319385ae7fae7b02a5edd36e5d9387c7a47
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
- condition-change: 条件変更: pipeline構成を変えてもexecution履歴とstage状態を追跡する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "只要執行過測試，不論結果如何都能進入後續階段的停止點。",
      "explanation": "品質閘門是根據結果是否符合既定條件來判斷，而不是只看測試是否執行。"
    },
    {
      "id": "B",
      "text": "不讓未達到既定測試與通過標準的成品部署到下一個環境的停止點。",
      "explanation": "這是品質閘門的正確作用。"
    },
    {
      "id": "C",
      "text": "為了遵守預定時間，在未達標時當場降低閾值的機制。",
      "explanation": "未達標時毫無根據地降低條件，會使品質閘門失去意義。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cicd-010",
  "objectiveId": "cicd-4",
  "prompt": "發行負責人根據驗證環境的結果，判斷是否部署到生產環境。請選出一項對品質閘門的正確說明。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline 階段",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "品質閘門的停止條件",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

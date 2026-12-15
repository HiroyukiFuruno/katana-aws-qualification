## fundamentals.cicd.checkpoint.delivery-deployment.v2
- locale: zh-TW
- revision: 2
- correct: B
- asset SHA: 9adc01e4108f16a4895ef671c134040c81512e45ab0aa5099a9a8da42c6a3141
- question SHA: 5e8dcf6f31b6fe348e49e69b4e57775d28f653c8a3de4ef635935ce2096941c2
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: target環境を変えても承認後のみdeploymentへ進める。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.delivery-deployment.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "區分持續交付與持續部署",
  "prompt": "營運團隊讓通過檢查的變更維持在可隨時發布的狀態，只有在負責人核准時才套用到生產環境。請選出一項符合此方針的選項。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-2",
  "sectionId": "delivery-deployment",
  "application": "recall",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "持續部署",
      "explanation": "這種方式不需人工核准，就會自動將變更發布到生產環境。"
    },
    {
      "id": "B",
      "text": "持續交付",
      "explanation": "它會維持變更處於可隨時發布的狀態。"
    },
    {
      "id": "C",
      "text": "手動重新建置",
      "explanation": "這不是可發布狀態的定義。"
    }
  ],
  "source": {
    "label": "AWS CodePipeline 核准",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "learning": {
    "reason": "delivery 表示可發布狀態。",
    "concept": "持續交付"
  }
}
```

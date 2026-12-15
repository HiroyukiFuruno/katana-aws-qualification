## fundamentals.release-rollback.checkpoint.rollback-recovery.v1
- locale: zh-TW
- revision: 2
- correct: A
- asset SHA: b84c892d09c8a86887ad2cae87803e60c2e567f785df6d328e010b7ebe048faf
- question SHA: f5e4446168f9cb44cc9895584254876958ae6d9365a71a2fafe6ed970e20d045
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.rollback-recovery.v1",
  "sectionId": "rollback-recovery",
  "objectiveId": "release-3",
  "prompt": "訂單 API 的更新版本存在缺陷。資料格式和相依項目沒有變更，而且以前的版本仍在執行。請選擇一種能最快恢復使用者處理的措施。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "執行切回以前版本的程序，並確認實際的訂單處理",
      "explanation": "由於已確認相容性，可以選擇切換到以前的版本。"
    },
    {
      "id": "B",
      "text": "在調查完成之前繼續切換到更新版本",
      "explanation": "這會擴大故障的影響範圍，因此不合適。"
    },
    {
      "id": "C",
      "text": "為了以防萬一寫回所有訂單",
      "explanation": "沒有跡象表明需要寫回資料。"
    },
    {
      "id": "D",
      "text": "只停止監控通知",
      "explanation": "停止通知並不能恢復使用者處理。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS CodeDeploy 的回復與重新部署",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "選擇切回以前版本並套用修正版",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "由於已確認相容性，可以選擇切換到以前的版本。",
    "concept": "套用以前的版本之前，檢查它與資料和相依項目的相容性。"
  }
}
```

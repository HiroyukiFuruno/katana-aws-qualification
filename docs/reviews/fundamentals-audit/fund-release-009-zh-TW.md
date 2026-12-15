## fund-release-009
- locale: zh-TW
- revision: 2
- correct: A,D
- asset SHA: b84c892d09c8a86887ad2cae87803e60c2e567f785df6d328e010b7ebe048faf
- question SHA: 92010b1a0633649983df05bb617ce47b9fa729dfcc19798304abef72bb195fcf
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "確認實際建立訂單和查詢訂單是否成功",
      "explanation": "這可以確認業務所需的操作已經恢復。"
    },
    {
      "id": "B",
      "text": "僅因切換操作完成就判斷已經復原",
      "explanation": "還需要另外確認處理是否確實已經恢復。"
    },
    {
      "id": "C",
      "text": "刪除故障期間的所有訂單",
      "explanation": "如果不先確認訂單是未處理訂單還是重複訂單就刪除，可能會遺失正確的訂單。"
    },
    {
      "id": "D",
      "text": "區分故障期間儲存的訂單和應重新處理的訂單",
      "explanation": "這可以確認部署回復對資料造成影響的範圍。"
    },
    {
      "id": "E",
      "text": "因為已恢復至先前的版本，所以不檢查監控指標",
      "explanation": "即使是先前的版本，也不一定能在目前環境中正常運作。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-009",
  "objectiveId": "release-3",
  "prompt": "出現費用計算異常的訂單 API 已切回先前的版本。請選擇兩項營運人員用來確認對使用者的影響已經消除的步驟。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodeDeploy 的回復與重新部署",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "切回後確認服務",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

## fund-release-003
- locale: zh-TW
- revision: 2
- correct: A,D
- asset SHA: b84c892d09c8a86887ad2cae87803e60c2e567f785df6d328e010b7ebe048faf
- question SHA: 3ee49bf94b0610b666e7c41be874b02f1923ab88ef77b03b534ee99c32349139
- source URLs: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- AWS URL: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- display URL: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
- display sources: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html=>https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html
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
      "text": "決定最初要傳送至更新版本的請求比例",
      "explanation": "這是選擇能夠限制影響的方式所需的條件。"
    },
    {
      "id": "B",
      "text": "即使舊版本與更新版本使用相同資料，也不調查相容性",
      "explanation": "無論採用哪種方式，都必須確認共用資料的相容性。"
    },
    {
      "id": "C",
      "text": "即使沒有監控，營運人員也一次切換所有使用者",
      "explanation": "這會使異常偵測與限制影響範圍更加困難。"
    },
    {
      "id": "D",
      "text": "確認可並行執行環境的容量與切回程序",
      "explanation": "如此即可判斷在環境之間切換的方式是否可行。"
    },
    {
      "id": "E",
      "text": "認為只要決定方式，就能從所有故障中自動復原",
      "explanation": "資料或外部相依項目的問題需要另外確認。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-003",
  "objectiveId": "release-1",
  "prompt": "預約 API 的營運團隊可以使用暫時的額外容量，但希望在新功能發生異常時限制對使用者的影響。請選出選擇方式時應採取的兩項措施。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon ECS 部署控制器與策略",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "根據需求選擇發布方式",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

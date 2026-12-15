## fund-release-001
- locale: ja
- revision: 2
- correct: A
- asset SHA: 7f62a235b8040f09b4ee279be2d6ac425600b46624d4bb4b11769253f54e752c
- question SHA: bc4eb13a04b2f727f7acd6654c9f560fd19b8e3b44d6f2d4d309a812df885454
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "カナリアデプロイとして、残りのリクエストは現在稼働中の版で処理する",
      "explanation": "最初の公開範囲を限定したまま、更新版の結果を確認できます。"
    },
    {
      "id": "B",
      "text": "更新版を公開する前に、現在稼働中の版をすべて停止する",
      "explanation": "現在稼働中の版を止めると、残りのリクエストを処理できません。"
    },
    {
      "id": "C",
      "text": "ローリング更新では常に全タスクを同時に交換する",
      "explanation": "ローリング更新ではタスクを順に置き換えます。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-001",
  "objectiveId": "release-1",
  "prompt": "決済APIを更新する担当者は、まず本番リクエストの一部を更新版へ送り、結果を検証します。この方式の説明として正しいものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon ECS のデプロイコントローラーと戦略",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "少量から公開する方式",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

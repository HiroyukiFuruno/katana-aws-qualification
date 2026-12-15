## fundamentals.release-rollback.checkpoint.deployment-strategies.v1
- locale: ja
- revision: 2
- correct: C
- asset SHA: 7f62a235b8040f09b4ee279be2d6ac425600b46624d4bb4b11769253f54e752c
- question SHA: 36da09dd2168dd40392418e7dde2c438cc453a18cc05e17efca051b04b97fc04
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.deployment-strategies.v1",
  "sectionId": "deployment-strategies",
  "objectiveId": "release-1",
  "prompt": "注文APIの運用担当者は、本番リクエストの5%だけで更新版を確認してから全体を切り替えたいと考えています。この要件を直接満たす方式を1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "タスクの一括置き換え",
      "explanation": "一括で置き換えると影響を最初の5%に限れません。"
    },
    {
      "id": "B",
      "text": "全リクエストの同時切り替え",
      "explanation": "実際のトラフィックを一部で確認する時間がありません。"
    },
    {
      "id": "C",
      "text": "カナリアデプロイ",
      "explanation": "初めは一部のリクエストだけを更新版に送る方法です。"
    },
    {
      "id": "D",
      "text": "データベースのバックアップ",
      "explanation": "バックアップは復元の備えであり、トラフィックを振り分けません。"
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "Amazon ECS のデプロイコントローラーと戦略",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "公開範囲と切り替え方式を選ぶ",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "初めは一部のリクエストだけを更新版に送る方法です。",
    "concept": "タスクの置き換えと、利用者のトラフィックを送る先の切り替えを区別します。"
  }
}
```

## fund-release-002
- locale: ja
- revision: 2
- correct: C
- asset SHA: 7f62a235b8040f09b4ee279be2d6ac425600b46624d4bb4b11769253f54e752c
- question SHA: a972784a865af8ef48c2ed99f897a1fd1b85b96923f8f78e50c5b0fee0ea57f6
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
      "text": "利用者を切り替える前に、新しい環境を検証できる",
      "explanation": "現在の環境を稼働させたまま、新しい環境を準備できます。"
    },
    {
      "id": "B",
      "text": "同時に動かす二つの環境の容量を確認する",
      "explanation": "一時的に両環境を動かせる容量が必要です。"
    },
    {
      "id": "C",
      "text": "利用者を戻せば、共有データの変更も自動で戻る",
      "explanation": "トラフィックを戻す操作はデータを変更しません。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-release-002",
  "objectiveId": "release-1",
  "prompt": "問い合わせAPIの運用者は、現在の環境と更新版の環境を並べ、検証後に利用者のトラフィックを更新版へ切り替えます。ブルー／グリーンについて誤っている説明を1つ選んでください。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon ECS のデプロイコントローラーと戦略",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "二つの環境の切り替え",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

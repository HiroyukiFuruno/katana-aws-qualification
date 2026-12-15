## fund-release-003
- locale: ja
- revision: 2
- correct: A,D
- asset SHA: 7f62a235b8040f09b4ee279be2d6ac425600b46624d4bb4b11769253f54e752c
- question SHA: 7de443389cc96a1b134c395f64a181f2eeccd00c619992f09a0a47b53606253c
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
      "text": "最初に更新版へ送るリクエストの割合を決める",
      "explanation": "影響を限定できる方式を選ぶための条件です。"
    },
    {
      "id": "B",
      "text": "以前の版と更新版が同じデータを使う場合も、互換性は調べない",
      "explanation": "共有データの互換性は方式にかかわらず必要です。"
    },
    {
      "id": "C",
      "text": "監視がなくても運用者は全利用者を一度に切り替える",
      "explanation": "異常の検出と影響の限定が難しくなります。"
    },
    {
      "id": "D",
      "text": "環境を併走できる容量と切り戻し手順を確認する",
      "explanation": "環境を切り替える方式の実現性を判断できます。"
    },
    {
      "id": "E",
      "text": "方式を決めれば、すべての障害から自動復旧できるとみなす",
      "explanation": "データや外部依存先の問題は別に確認が必要です。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-003",
  "objectiveId": "release-1",
  "prompt": "予約APIの運用チームは、一時的な追加容量を使えますが、新機能が異常な場合に利用者への影響を限定したいと考えています。方式を選ぶときに行うべきことを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "deployment-strategies",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon ECS のデプロイコントローラーと戦略",
    "url": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs_service-options.html"
  },
  "title": "要件から公開方式を選ぶ",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

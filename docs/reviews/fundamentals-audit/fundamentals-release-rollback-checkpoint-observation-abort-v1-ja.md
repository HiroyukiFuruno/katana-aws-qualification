## fundamentals.release-rollback.checkpoint.observation-abort.v1
- locale: ja
- revision: 4
- correct: D
- asset SHA: 7f62a235b8040f09b4ee279be2d6ac425600b46624d4bb4b11769253f54e752c
- question SHA: 484e2ba0dbc5099ea34e803ab8bd3b980db5cb17217002b0be06f7b9fda820a5
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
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
  "id": "fundamentals.release-rollback.checkpoint.observation-abort.v1",
  "sectionId": "observation-abort",
  "objectiveId": "release-2",
  "prompt": "注文APIの運用担当者は、カナリア公開前に、更新版の注文完了率が下限を下回った場合は公開を止めて以前の版へ戻すと決めました。本番の5%を処理する更新版で、判定に必要な件数を観測した結果、注文完了率が下限を割りました。担当者が最初に取るべき行動を1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "更新版へ送るリクエストを全体に広げる。",
      "explanation": "中止条件を満たした状態で、同じ問題に遭う利用者を増やす。"
    },
    {
      "id": "B",
      "text": "注文完了率の監視を停止して公開を続ける。",
      "explanation": "監視を外しても、完了率の悪化は解消しない。"
    },
    {
      "id": "C",
      "text": "以前の版を停止して更新版に一本化する。",
      "explanation": "以前の版に戻すために使える処理先を失う。"
    },
    {
      "id": "D",
      "text": "公開範囲の拡大を止め、決めていた手順でリクエストを以前の版へ戻す。",
      "explanation": "事前に定めた条件を満たしており、影響の拡大を止められる。"
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "AWS CodeDeploy のアラームとロールバックの設定",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 4,
  "title": "公開範囲を広げる条件と中止条件を決める",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "中止条件を満たしているため、影響を広げずに復旧へ移ります。",
    "concept": "監視項目、観測時間、中止条件を公開前に決めます。"
  }
}
```

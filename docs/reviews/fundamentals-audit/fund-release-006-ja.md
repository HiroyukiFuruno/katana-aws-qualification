## fund-release-006
- locale: ja
- revision: 2
- correct: B,E
- asset SHA: 7f62a235b8040f09b4ee279be2d6ac425600b46624d4bb4b11769253f54e752c
- question SHA: 3edb310f44c6713599bb428b600f7f36291d104aabd68a7433ac882e255e23b1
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
      "text": "更新版と以前の版の配送登録の成功率を分けて確認する",
      "explanation": "利用者に影響する処理の失敗を見つけられます。"
    },
    {
      "id": "B",
      "text": "全体平均が安定しているので異常はないと判断する",
      "explanation": "一部に限った失敗を全体平均では捉えられません。"
    },
    {
      "id": "C",
      "text": "失敗が中止条件を満たしたら、更新版への切り替えを止める",
      "explanation": "影響範囲を広げずに原因を調べられます。"
    },
    {
      "id": "D",
      "text": "担当者が復旧手順と異常が始まった時刻を確認する",
      "explanation": "復旧の判断と事後の調査に役立ちます。"
    },
    {
      "id": "E",
      "text": "失敗した処理は除外し、成功率が戻るまで公開を続ける",
      "explanation": "失敗を集計から除外すると利用者への影響が見えなくなります。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-006",
  "objectiveId": "release-2",
  "prompt": "配送APIの更新版は本番の一部を処理しています。API全体の平均応答時間は安定していますが、更新版だけで配送登録の失敗が増えました。この状況で誤っている判断を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeDeploy のアラームとロールバックの設定",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "全体平均に隠れた失敗",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

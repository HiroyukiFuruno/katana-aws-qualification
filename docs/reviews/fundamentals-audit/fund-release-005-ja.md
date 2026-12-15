## fund-release-005
- locale: ja
- revision: 3
- correct: B,C
- asset SHA: 7f62a235b8040f09b4ee279be2d6ac425600b46624d4bb4b11769253f54e752c
- question SHA: 0f0871cf5e45e163604f8202f3300cf34db097b4aac8c7bcddc0a0a2203ade0a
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
      "text": "公開範囲を広げず、ログと計測経路を確認して更新版の注文完了率を測り直す。",
      "explanation": "計測が復旧すれば、段階拡大の条件を満たすか判断できる。"
    },
    {
      "id": "B",
      "text": "更新版の注文完了率が記録されていないので、完了率は下限を割っていないと判断する。",
      "explanation": "計測値がない状態では下限との比較ができない。"
    },
    {
      "id": "C",
      "text": "全体の注文完了率が下限以上なら、更新版も下限以上とみなして残りを切り替える。",
      "explanation": "更新版が処理するのは全体の5%なので、以前の版の成功件数に更新版の失敗が埋もれることがある。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-release-005",
  "objectiveId": "release-2",
  "prompt": "注文APIを更新する担当者は、本番リクエストの5%を更新版へ送りました。更新版がリクエストを処理していることはログで確認できましたが、更新版の注文完了率は計測できません。公開範囲を広げるには、更新版の注文完了率が事前に定めた下限以上であることが条件です。このときの判断として誤っているものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeDeploy のアラームとロールバックの設定",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "監視データが足りないとき",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

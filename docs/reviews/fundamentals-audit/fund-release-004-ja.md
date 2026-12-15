## fund-release-004
- locale: ja
- revision: 3
- correct: A,C
- asset SHA: 7f62a235b8040f09b4ee279be2d6ac425600b46624d4bb4b11769253f54e752c
- question SHA: e4cc4eaef0329a7f4a4a8c55d508530e74fc5e2acfc9ab72e85c47448efc7b4c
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
      "text": "観測する時間と、拡大を止めるエラー率や応答時間の基準",
      "explanation": "メトリクスをどう判断するかを事前に揃えられます。"
    },
    {
      "id": "B",
      "text": "更新版で異常が出ても、必ず予定時刻に全面公開する方針",
      "explanation": "公開時刻より、規定した安全条件に従う必要があります。"
    },
    {
      "id": "C",
      "text": "更新版と以前の版を比較する対象操作とメトリクス",
      "explanation": "同じ操作の差を見られ、全体平均だけでは更新版の失敗を見落としにくくなります。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-release-004",
  "objectiveId": "release-2",
  "prompt": "検索APIの担当者が更新版を一部の本番リクエストに公開します。更新版による異常を早めに見つけるため、公開前に決めるべきものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodeDeploy のアラームとロールバックの設定",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "公開前に決める中止条件",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

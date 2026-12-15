## fund-release-008
- locale: ja
- revision: 3
- correct: C
- asset SHA: 7f62a235b8040f09b4ee279be2d6ac425600b46624d4bb4b11769253f54e752c
- question SHA: 1300a125fd2ddedf28d1887b08f16656bd9ca7c71dc3c3f57946576d10b6314d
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "更新版が保存した予約を特定し、どの利用者の照会に影響するか確認する。",
      "explanation": "既に書き込まれたデータにも対応が必要なので、影響範囲を調べる。"
    },
    {
      "id": "B",
      "text": "新しい形式を読み取れる修正版を用意し、既存の予約と更新版が保存した予約の両方を照会できるか検証する。",
      "explanation": "新旧のデータを保持したまま復旧できる案を確認できる。"
    },
    {
      "id": "C",
      "text": "トラフィックを以前の版へ戻せば、予約データの形式も自動的に以前の形式に戻ると判断する。",
      "explanation": "リクエストの送信先を切り替えても、保存済みのデータは変わらない。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-release-008",
  "objectiveId": "release-3",
  "prompt": "予約APIの運用担当者は、更新版が一部の予約を、以前の版では読み取れない形式で保存したことを確認しました。保存済みの予約を失わずに予約の照会を復旧するには、どの判断が誤っていますか。1つ選んでください。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeDeploy のロールバックと再デプロイ",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "切り戻しでデータは変わらない",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

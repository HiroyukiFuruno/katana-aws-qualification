## fundamentals.release-rollback.checkpoint.rollback-recovery.v1
- locale: ja
- revision: 2
- correct: A
- asset SHA: 7f62a235b8040f09b4ee279be2d6ac425600b46624d4bb4b11769253f54e752c
- question SHA: 81b6ada146cd0cb1f5688e8eb3a1cdc4adbd479102fbf78a614d7ef71e3648aa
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.rollback-recovery.v1",
  "sectionId": "rollback-recovery",
  "objectiveId": "release-3",
  "prompt": "注文APIの更新版に不具合があります。データの形式や依存先は変えておらず、以前の版が稼働中です。利用者の処理を最も早く回復させる対処を1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "以前の版への切り戻し手順を実行し、実際の注文処理を確認する",
      "explanation": "互換性を確認できているため、以前の版への切り替えを選べます。"
    },
    {
      "id": "B",
      "text": "原因の調査が終わるまで更新版への切り替えを続ける",
      "explanation": "障害の影響を広げるため不適切です。"
    },
    {
      "id": "C",
      "text": "念のためすべての注文を書き戻す",
      "explanation": "データを書き戻す必要性が示されていません。"
    },
    {
      "id": "D",
      "text": "監視通知だけを止める",
      "explanation": "通知を止めても利用者の処理は回復しません。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS CodeDeploy のロールバックと再デプロイ",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "以前の版への切り戻しと修正版の適用を選ぶ",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "互換性を確認できているため、以前の版への切り替えを選べます。",
    "concept": "以前の版を適用する前に、データと依存先との互換性を調べます。"
  }
}
```

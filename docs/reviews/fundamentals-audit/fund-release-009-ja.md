## fund-release-009
- locale: ja
- revision: 2
- correct: A,D
- asset SHA: 7f62a235b8040f09b4ee279be2d6ac425600b46624d4bb4b11769253f54e752c
- question SHA: b629e965ce3b4332e33863c684a361f96d4d71862b54d6b4b542d81fd8167173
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
      "text": "実際の注文作成と照会が成功するか確かめる",
      "explanation": "業務で必要な操作が戻ったことを確認できます。"
    },
    {
      "id": "B",
      "text": "切り替え操作が完了しただけで復旧と判断する",
      "explanation": "処理が実際に戻ったかは別に確認する必要があります。"
    },
    {
      "id": "C",
      "text": "障害中の注文はすべて削除する",
      "explanation": "未処理か重複かを調べずに削除すると正しい注文を失います。"
    },
    {
      "id": "D",
      "text": "障害中に保存された注文と再処理すべき注文を区別する",
      "explanation": "デプロイの切り戻しがデータに及ぼす範囲を確認できます。"
    },
    {
      "id": "E",
      "text": "以前の版へ戻したので、監視指標を確認しない",
      "explanation": "以前の版でも、現在の環境で問題なく動くとは限りません。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-release-009",
  "objectiveId": "release-3",
  "prompt": "料金計算に異常が出た注文APIを以前の版に戻しました。運用担当者が利用者への影響が解消されたことを確認する手順を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "rollback-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodeDeploy のロールバックと再デプロイ",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html"
  },
  "title": "切り戻し後にサービスを確かめる",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

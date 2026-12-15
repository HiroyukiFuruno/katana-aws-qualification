## fundamentals.release-rollback.checkpoint.database-recovery.v1
- locale: ja
- revision: 2
- correct: C,D
- asset SHA: 7f62a235b8040f09b4ee279be2d6ac425600b46624d4bb4b11769253f54e752c
- question SHA: b629bbf7fdccefe3447596a4111cfd04b4a040a3a2830ae5478b81a733c0c081
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html|https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html|https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html=>https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS reachability: original source 404; whitepaper supplemental URL reachable; provenance partial
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。 現行resolverの非ja表示先を反映し、testingはLambda testing guide、database recoveryはRDS restore from snapshotの直接事実を補助根拠として確認した。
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
  "id": "fundamentals.release-rollback.checkpoint.database-recovery.v1",
  "sectionId": "database-recovery",
  "objectiveId": "release-4",
  "prompt": "新旧の注文APIが同時に動く状態で、配送先を保存する列を変更します。運用担当者が安全な移行と復旧のために行うことを2つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "以前の版が稼働している間に古い列を削除する",
      "explanation": "以前の版がその列を使っていると、処理が失敗します。"
    },
    {
      "id": "B",
      "text": "データベースの変更を記録しない",
      "explanation": "異常時の調査と復元の判断に変更履歴が必要です。"
    },
    {
      "id": "C",
      "text": "新しい列を追加し、新旧の読み書きを事前に試す",
      "explanation": "以前の版と更新版が同じデータベースを使えることを検証できます。"
    },
    {
      "id": "D",
      "text": "バックアップから別の環境に復元し、注文データの確認を試す",
      "explanation": "復元後に必要なデータと手順を検証できます。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "AWS 規範ガイダンスのデータベーススキーマ変更",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "新旧のアプリケーションが使えるデータ構造にする",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "以前の版と更新版が同じデータベースを使えることを検証できます。 復元後に必要なデータと手順を検証できます。",
    "concept": "先に追加・移行し、以前の版が不要になってから古い構造を取り除きます。"
  }
}
```

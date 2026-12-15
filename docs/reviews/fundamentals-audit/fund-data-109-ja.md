## fund-data-109
- locale: ja
- revision: 3
- correct: A,B
- asset SHA: f5942b588f0c6700a6a7382c4caf4e76f6cf3c641570dac6d76a87e92b948294
- question SHA: c02424dda8ef369a27e12145f5bb6900fb0f740c6fcb909db6876cc4d0621386
- source URLs: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display sources: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html=>https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: 復元先や時間目標を変えてもrestore job成功だけでなく業務操作/既存データ照会を確認する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "障害発生を想定した時点から、復元先に切り替えて注文を受け付けられるようになるまでの時間を測る。",
      "explanation": "復旧時間には、バックアップからの復元だけでなく、接続の切り替えや注文サービスの動作確認に要する時間も含めます。"
    },
    {
      "id": "B",
      "text": "注文アプリケーションを復元先に接続し、テスト注文の登録と、復元時点にある注文の照会が成功することを確認する。",
      "explanation": "利用者が必要とする注文操作を、アプリケーションから復元先へ接続して確認します。"
    },
    {
      "id": "C",
      "text": "データベースの復元ジョブが成功すれば、注文サービスを再開できたと判断する。",
      "explanation": "復元ジョブの成功だけでは、注文アプリケーションが復元先へ接続し、注文を処理できることまでは確認できません。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-data-109",
  "objectiveId": "recovery",
  "prompt": "注文サービスの運用チームは、注文データベースが使えなくなった場合の訓練を行います。バックアップを別のデータベースに復元して、障害発生から30分以内に注文サービスを再開できるか確認します。この判断に必要な確認を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Backup restore testing",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "バックアップと復元",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

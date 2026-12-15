## fundamentals.data-protection.checkpoint.recovery.v1
- locale: ja
- revision: 2
- correct: B
- asset SHA: f5942b588f0c6700a6a7382c4caf4e76f6cf3c641570dac6d76a87e92b948294
- question SHA: e6c339a87c64eb958b1417ed76e14ea89b5f52f7465e1a09973119cfec4498d7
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: backup対象を変えても分離先restore、時間、整合性、接続を記録する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.recovery.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "バックアップ成功と復元可能性を分けて検証する",
  "prompt": "DB担当者は、バックアップの作成が成功したことを確認しました。目標復旧時間（RTO）内に注文処理を再開できるかは未確認です。次に行う検証を1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "recovery",
  "sectionId": "recovery",
  "application": "integrate",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "成功通知を監査証跡にして終了する",
      "explanation": "復元可能性は示しません。"
    },
    {
      "id": "B",
      "text": "分離先へ復元し、所要時間・整合性・アプリ接続を記録する",
      "explanation": "目標と実測を比較できます。"
    },
    {
      "id": "C",
      "text": "本番データを削除して復元を試す",
      "explanation": "安全な試験ではありません。"
    },
    {
      "id": "D",
      "text": "RTOを実測に合わせて変更する",
      "explanation": "先に実測が必要です。"
    }
  ],
  "source": {
    "label": "AWS Backup restore testing",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "learning": {
    "reason": "目標と実測を比較できます。",
    "concept": "復元検証"
  }
}
```

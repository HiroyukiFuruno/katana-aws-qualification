## fund-release-011
- locale: ja
- revision: 3
- correct: B
- asset SHA: 7f62a235b8040f09b4ee279be2d6ac425600b46624d4bb4b11769253f54e752c
- question SHA: 5ca482c49c07247e7ac590f464355f3499f9ae3a8b7b4bd5e09c3d3c97eba96b
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html=>https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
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
      "text": "09:00以降に元のデータベースで受け付けた注文を特定する。",
      "explanation": "復元先の状態と、復元時点以降に受け付けた注文の違いを把握できる。"
    },
    {
      "id": "B",
      "text": "復元が完了したので、09:00より後の注文もすべて復元先に入っていると判断する。",
      "explanation": "復元したのは09:00時点のスナップショットであり、それ以降に受け付けた注文はこの復元に含まれない。"
    },
    {
      "id": "C",
      "text": "切り替え前に元のデータベースと復元先の注文を照合し、復元先へ反映する差分と反映手順を決める。",
      "explanation": "切り替え後も受け付け済みの注文を扱えるようにする。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-release-011",
  "objectiveId": "release-4",
  "prompt": "注文サービスの運用担当者は、09:00時点のデータベースのスナップショットから、別のデータベースへ復元しました。元のサービスでは09:00以降も注文を受け付けており、復元先への切り替えはまだ行っていません。受け付けた注文を失わず切り替えるための判断として誤っているものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon RDSのスナップショットからの復元",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html"
  },
  "title": "バックアップの後に入った注文",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

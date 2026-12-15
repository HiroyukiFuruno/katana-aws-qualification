## fund-release-010
- locale: ja
- revision: 2
- correct: A
- asset SHA: 7f62a235b8040f09b4ee279be2d6ac425600b46624d4bb4b11769253f54e752c
- question SHA: 69d22f350ff71d20278a7a829afe4d2c3494fec87e3fe9d2e771a9fa8e19014e
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html|https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html=>https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS reachability: original source 404; whitepaper supplemental URL reachable; provenance partial
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。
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
      "text": "新しい列を追加し、移行期間中は古い列も利用できるようにする",
      "explanation": "新旧のアプリケーションが同時に動いてもデータを扱えます。"
    },
    {
      "id": "B",
      "text": "先に古い列を削除し、そのあとで更新版を出す",
      "explanation": "移行中に以前の版が古い列を使えず、処理が失敗します。"
    },
    {
      "id": "C",
      "text": "データ移行の完了を確認せずに古い列を削除する",
      "explanation": "移行漏れがあれば値が失われるおそれがあります。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-010",
  "objectiveId": "release-4",
  "prompt": "会員APIの担当者は、以前の版と更新版を併走させながら会員データの列を改名します。安全な手順を1つ選んでください。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "database-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS 規範ガイダンスのデータベーススキーマ変更",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "title": "新旧が使える列を残す",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

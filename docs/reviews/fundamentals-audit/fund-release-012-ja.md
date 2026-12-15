## fund-release-012
- locale: ja
- revision: 2
- correct: B,E
- asset SHA: 7f62a235b8040f09b4ee279be2d6ac425600b46624d4bb4b11769253f54e752c
- question SHA: 88fab377a3ffbda08c0689917c27da5939f5bc1d95a05d508fadf9fa91729eb2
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
      "text": "以前の版が更新版の書いたデータを読めるかを確認する",
      "explanation": "アプリケーションへの切り戻しに必要な確認です。"
    },
    {
      "id": "B",
      "text": "以前の版を適用すれば、スキーマ変更も自動で戻ると考える",
      "explanation": "アプリケーションのデプロイではデータベースの構造は戻りません。"
    },
    {
      "id": "C",
      "text": "復元先を用意し、復元したデータをアプリが使えるかを確認する",
      "explanation": "データとアプリの組み合わせが成り立つことを検証できます。"
    },
    {
      "id": "D",
      "text": "バックアップから復元する場合、取得後の新規予約の扱いを決める",
      "explanation": "復元時点より後のデータを失う場合があるためです。"
    },
    {
      "id": "E",
      "text": "バックアップ取得に成功したため、復元手順の検証は省く",
      "explanation": "バックアップの存在だけでは、復元手順と所要時間を確認できません。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-012",
  "objectiveId": "release-4",
  "prompt": "予約APIの更新版がデータの構造も変更します。運用チームは、障害時にアプリケーションとデータをどこまで戻せるかを計画しています。誤っている考え方を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS 規範ガイダンスのデータベーススキーマ変更",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "title": "アプリとデータの復旧を区別する",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

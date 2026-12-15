## fund-testing-003
- locale: ja
- revision: 2
- correct: A,D
- asset SHA: fb7d92fdc3e2006e95e07e2f980a6de1b73ea72f748ddc644029bd568843fb91
- question SHA: 15bf03cb033f2afe983d97e516f8af86032fc02f97929571fc7cd08d81ebc0b7
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html|https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html|https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html
- display URL: https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html=>https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html
- AWS reachability: original source is retained as provenance; resolver display sources were verified: ja uses the localized technical-foundation page, non-ja uses https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html; supplemental source is recorded separately.
- display resolver: original source is retained; ja resolver displays https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html, while non-ja resolver displays https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html; supplemental source is recorded separately.
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。 display resolver: original URL is retained; ja resolver displays the locale alias (data: https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/encryption-best-practices/welcome.html, testing: https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html), while non-ja uses the Lambda testing guide resolver alias; supplemental English source is recorded separately. 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。 現行resolverの非ja表示先を反映し、testingはLambda testing guide、database recoveryはRDS restore from snapshotの直接事実を補助根拠として確認した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: 利用経路を変えても局所規則は単体、利用者経路はE2Eに分け、E2E再実行だけへ依存しない。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "割引計算の規則を固定入力で単体テストする。",
      "explanation": "局所規則は単体テストで速く確認できます。"
    },
    {
      "id": "B",
      "text": "割引の計算規則を、画面から注文できるかの確認だけで検証する。",
      "explanation": "一つの購入経路が成功しても、割引の条件や境界値がすべて正しいとは判断できません。"
    },
    {
      "id": "C",
      "text": "ログインから購入完了までのE2Eテストを削除し、単体テストだけで代替する。",
      "explanation": "単体テストだけでは利用者の経路を確認できません。"
    },
    {
      "id": "D",
      "text": "ログインから購入完了までをE2Eテストする。",
      "explanation": "利用者に近い重要経路を確認できます。"
    },
    {
      "id": "E",
      "text": "すべての失敗をE2Eテストの再実行だけで調査する。",
      "explanation": "原因範囲が広いE2Eテストだけでは、局所規則やサービス境界の不一致を絞りにくくなります。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-testing-003",
  "objectiveId": "test-levels",
  "prompt": "注文サービスの開発チームは、リリース前に割引の計算規則と、利用者がログインして購入を完了できることを確認します。それぞれの確認に適したテストを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "test-levels",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS testing strategy",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "title": "注文経路のテスト設計",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

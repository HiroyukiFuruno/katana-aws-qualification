## fund-testing-002
- locale: ja
- revision: 3
- correct: B
- asset SHA: fb7d92fdc3e2006e95e07e2f980a6de1b73ea72f748ddc644029bd568843fb91
- question SHA: e704dc6f4e8dc336690ee40a955a4738131895f962c7e002505065b4923559ae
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
- condition-change: 条件変更: 決済APIや通貨を変えても単体成功だけで外部受理を判断せず、結合で要求/応答を確認する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "E2Eテストで使った商品価格と割引条件を固定し、注文サービスが計算した割引後の金額を単体テストで確認する。",
      "explanation": "注文サービス内部の計算を、決済処理と切り離して確認できる。"
    },
    {
      "id": "B",
      "text": "割引計算の単体テストが成功した時点で、決済サービスが注文サービスからの要求を受理したと判断する。",
      "explanation": "計算の結果だけではAPIをまたぐ通信の成否は分からない。"
    },
    {
      "id": "C",
      "text": "決済サービスの検証環境を使い、注文サービスから決済APIへ渡した金額と通貨、APIが返した応答を結合テストで確認する。",
      "explanation": "注文と決済のサービス境界に絞って原因を調べられる。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-002",
  "objectiveId": "test-levels",
  "prompt": "通販サイトの開発担当者は、割引を使って注文を確定するE2Eテストを実行しました。画面は決済エラーを表示しましたが、割引後の請求額も正しかったか確認できていません。割引計算と決済連携を切り分ける対応として、不適切なものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "test-levels",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS testing strategy",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "title": "E2E失敗の切り分け",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

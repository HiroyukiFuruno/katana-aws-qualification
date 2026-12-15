## fundamentals.testing-quality.checkpoint.test-levels.v1
- locale: zh-TW
- revision: 2
- correct: A
- asset SHA: 1d49b9773dc4d9e3820c1b80f339d35d51b538996b4f1fb4eca93d451d15b61a
- question SHA: 0ea75ace411c48105a0f21c927dac10c0699a5a38854914ab285d93cb7708374
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html|https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html|https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html|https://docs.aws.amazon.com/wellarchitected/latest/framework/rel08-bp02.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html
- display URL: https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html=>https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html|https://docs.aws.amazon.com/wellarchitected/latest/framework/rel08-bp02.html=>https://docs.aws.amazon.com/wellarchitected/latest/framework/rel08-bp02.html
- AWS reachability: original source is retained as provenance; resolver display sources were verified: ja uses the localized technical-foundation page, non-ja uses https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html; supplemental source is recorded separately.
- display resolver: original source is retained; ja resolver displays https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html, while non-ja resolver displays https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html; supplemental source is recorded separately.
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。 display resolver: original URL is retained; ja resolver displays the locale alias (data: https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/encryption-best-practices/welcome.html, testing: https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html), while non-ja uses the Lambda testing guide resolver alias; supplemental English source is recorded separately. 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。 現行resolverの非ja表示先を反映し、testingはLambda testing guide、database recoveryはRDS restore from snapshotの直接事実を補助根拠として確認した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: HTTP/DB/認証の境界を変えても複数component接続は結合テストで検証する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.test-levels.v1",
  "revision": 2,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "選擇測試驗證的範圍",
  "prompt": "開發人員確認了一個只有在訂單 API 連接到 HTTP 用戶端、資料庫和身分驗證服務時才會發生的失敗。請選擇一種用於驗證此整合的測試類型。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "test-levels",
  "sectionId": "test-levels",
  "application": "recall",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "整合測試",
      "explanation": "用於驗證多個元件或外部邊界之間的連線。"
    },
    {
      "id": "B",
      "text": "單元測試",
      "explanation": "針對單一函式的區域規則。"
    },
    {
      "id": "C",
      "text": "僅靜態分析（lint）",
      "explanation": "不會確認執行階段的連線。"
    },
    {
      "id": "D",
      "text": "僅畫面影像比較",
      "explanation": "無法確認 HTTP、資料庫和身分驗證邊界。"
    }
  ],
  "source": {
    "label": "AWS 測試策略",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "learning": {
    "reason": "用於驗證多個元件或外部邊界之間的連線。",
    "concept": "測試粒度邊界"
  }
}
```

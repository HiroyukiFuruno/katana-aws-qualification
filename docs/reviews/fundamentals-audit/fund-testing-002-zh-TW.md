## fund-testing-002
- locale: zh-TW
- revision: 3
- correct: B
- asset SHA: 1d49b9773dc4d9e3820c1b80f339d35d51b538996b4f1fb4eca93d451d15b61a
- question SHA: 1ec499469f1f0ce818aed4852020ec637dc5d3ff9b91db03b64fb160eceec9ad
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "固定 E2E 測試中使用的商品價格和折扣條件，並透過單元測試確認訂單服務計算出的折扣後金額。",
      "explanation": "可以將訂單服務內部的計算與付款處理分開確認。"
    },
    {
      "id": "B",
      "text": "折扣計算的單元測試成功後，就判斷付款服務已接受訂單服務發出的請求。",
      "explanation": "僅憑計算結果無法得知跨 API 通訊是否成功。"
    },
    {
      "id": "C",
      "text": "使用付款服務的驗證環境，透過整合測試確認訂單服務傳給付款 API 的金額和貨幣，以及 API 傳回的回應。",
      "explanation": "可以將調查範圍集中在訂單服務與付款服務的邊界上。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-002",
  "objectiveId": "test-levels",
  "prompt": "電子商務網站的開發人員執行了使用折扣完成訂單的 E2E 測試。畫面顯示付款錯誤，但無法確認折扣後的帳單金額是否也正確。請選出一項不適合用來區分折扣計算與付款整合問題的處理方式。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "test-levels",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS 測試策略",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "title": "排查 E2E 失敗",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

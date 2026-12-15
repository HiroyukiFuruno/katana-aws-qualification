## fund-testing-002
- locale: zh-CN
- revision: 3
- correct: B
- asset SHA: 253d027f999cb82c5d2b4f919c5058537ce804b5c4d4476657e0c4aefeabaf21
- question SHA: 8d00b1a7b92e513fc98c20fb3a107400a8cc6cfa2f77039f98a7a0518e0f8ce8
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "固定 E2E 测试中使用的商品价格和折扣条件，并通过单元测试确认订单服务计算出的折后金额。",
      "explanation": "可以将订单服务内部的计算与支付处理分开确认。"
    },
    {
      "id": "B",
      "text": "折扣计算的单元测试成功后，就判断支付服务已接受订单服务发出的请求。",
      "explanation": "仅凭计算结果无法得知跨 API 通信是否成功。"
    },
    {
      "id": "C",
      "text": "使用支付服务的验证环境，通过集成测试确认订单服务传给支付 API 的金额和货币，以及 API 返回的响应。",
      "explanation": "可以将调查范围集中在订单服务与支付服务的边界上。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-002",
  "objectiveId": "test-levels",
  "prompt": "电商网站的开发人员执行了一个使用折扣完成订单的 E2E 测试。页面显示了支付错误，但无法确认折扣后的账单金额是否也正确。请选择一项不适合用于区分折扣计算和支付集成问题的处理方式。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "test-levels",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS 测试策略",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "title": "排查 E2E 失败",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

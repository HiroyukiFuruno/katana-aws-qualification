## fund-testing-003
- locale: zh-CN
- revision: 2
- correct: A,D
- asset SHA: 253d027f999cb82c5d2b4f919c5058537ce804b5c4d4476657e0c4aefeabaf21
- question SHA: 4b985b14d4d80a1b8fb82fcfaec92518a3afd6e87e113301b4e4fde0b584882a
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "使用固定输入对折扣计算规则进行单元测试。",
      "explanation": "使用单元测试可以快速确认局部规则。"
    },
    {
      "id": "B",
      "text": "仅通过确认能否从界面下单来验证折扣计算规则。",
      "explanation": "即使一条购买路径成功，也不能据此判断所有折扣条件和边界值都正确。"
    },
    {
      "id": "C",
      "text": "删除从登录到购买完成的 E2E 测试，只用单元测试替代。",
      "explanation": "仅靠单元测试无法确认用户路径。"
    },
    {
      "id": "D",
      "text": "对从登录到购买完成的流程执行 E2E 测试。",
      "explanation": "这样可以确认贴近用户的重要路径。"
    },
    {
      "id": "E",
      "text": "仅通过重新运行 E2E 测试来调查所有失败。",
      "explanation": "仅依靠原因范围较广的 E2E 测试，会更难缩小局部规则或服务边界的不一致。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-testing-003",
  "objectiveId": "test-levels",
  "prompt": "订单服务开发团队在发布前确认折扣计算规则，以及用户能够登录并完成购买。请选择适合这两项确认的两种测试。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "test-levels",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS 测试策略",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "title": "订单路径测试设计",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

## fund-testing-001
- locale: ja
- revision: 2
- correct: A
- asset SHA: fb7d92fdc3e2006e95e07e2f980a6de1b73ea72f748ddc644029bd568843fb91
- question SHA: 0663960dfc1e1a8836b7eb5cd363aa3b1cfb72f0b6622eb44c7c81a67c37fed2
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
- condition-change: 条件変更: API/DB/認証境界を変えても単体=局所、結合=境界、E2E=利用経路の役割分担を維持する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "単体テストは局所規則、結合テストはサービス境界、E2Eテストは利用経路を確認する。",
      "explanation": "本文で区別した対象範囲に対応する正しい説明です。"
    },
    {
      "id": "B",
      "text": "結合テストは利用者の画面操作だけを確認する。",
      "explanation": "画面からの一連の利用経路はE2Eテストの対象であり、結合テストはAPIやDBなどの境界を確認します。"
    },
    {
      "id": "C",
      "text": "単体テストが通れば、サービス間の認証やデータ形式も確認済みである。",
      "explanation": "単体テストだけでは実際のサービス境界を確認できません。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-testing-001",
  "objectiveId": "test-levels",
  "prompt": "開発担当者は注文APIの品質を確認するため、単体テスト、結合テスト、E2Eテストを使い分けます。正しい説明を1つ選んでください。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "test-levels",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS testing strategy",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "title": "粒度の定義",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

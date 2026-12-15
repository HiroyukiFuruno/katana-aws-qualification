## fund-testing-002
- locale: ko
- revision: 3
- correct: B
- asset SHA: ba5ff06587fc586e1588c9b6b3587749ea5efd18d750939d10da494d36717676
- question SHA: a44325e3d1cae881147f6a880ee1e3a16bf8a0675480ed7e4b4b3c3b9f9e0459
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "E2E 테스트에서 사용한 상품 가격과 할인 조건을 고정하고, 주문 서비스가 계산한 할인 후 금액을 단위 테스트로 확인합니다.",
      "explanation": "주문 서비스 내부의 계산을 결제 처리와 분리하여 확인할 수 있습니다."
    },
    {
      "id": "B",
      "text": "할인 계산 단위 테스트가 성공하면 결제 서비스가 주문 서비스의 요청을 수락했다고 판단합니다.",
      "explanation": "계산 결과만으로는 API를 통한 통신 성공 여부를 알 수 없습니다."
    },
    {
      "id": "C",
      "text": "결제 서비스의 검증 환경을 사용하고, 주문 서비스에서 결제 API로 전달한 금액과 통화, API가 반환한 응답을 통합 테스트로 확인합니다.",
      "explanation": "주문 서비스와 결제 서비스의 경계에 집중하여 원인을 조사할 수 있습니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-002",
  "objectiveId": "test-levels",
  "prompt": "온라인 쇼핑 사이트의 개발 담당자가 할인을 적용해 주문을 확정하는 E2E 테스트를 실행했습니다. 화면에는 결제 오류가 표시되었지만, 할인 후 청구 금액도 올바른지는 확인하지 못했습니다. 할인 계산과 결제 연동을 분리해 조사하는 대응으로 적절하지 않은 것을 하나 고르세요.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "test-levels",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS 테스트 전략",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "title": "E2E 실패 원인 분류",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

## fund-testing-003
- locale: ko
- revision: 2
- correct: A,D
- asset SHA: ba5ff06587fc586e1588c9b6b3587749ea5efd18d750939d10da494d36717676
- question SHA: 52a24f915263586e9ed65b2c904af6371a00461c5a74c3cdd233e8933e1079f2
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "고정 입력으로 할인 계산 규칙을 단위 테스트한다.",
      "explanation": "국소 규칙은 단위 테스트로 빠르게 확인할 수 있습니다."
    },
    {
      "id": "B",
      "text": "화면에서 주문할 수 있는지만 확인하여 할인 계산 규칙을 검증한다.",
      "explanation": "하나의 구매 경로가 성공하더라도 모든 할인 조건과 경계값이 올바르다고 판단할 수는 없습니다."
    },
    {
      "id": "C",
      "text": "로그인부터 구매 완료까지의 E2E 테스트를 삭제하고 단위 테스트만으로 대체한다.",
      "explanation": "단위 테스트만으로는 사용자 경로를 확인할 수 없습니다."
    },
    {
      "id": "D",
      "text": "로그인부터 구매 완료까지 E2E 테스트를 수행한다.",
      "explanation": "사용자에게 가까운 중요한 경로를 확인할 수 있습니다."
    },
    {
      "id": "E",
      "text": "모든 실패를 E2E 테스트를 다시 실행하는 것만으로 조사한다.",
      "explanation": "원인 범위가 넓은 E2E 테스트만으로는 국소 규칙이나 서비스 경계의 불일치를 좁히기 어렵습니다."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-testing-003",
  "objectiveId": "test-levels",
  "prompt": "주문 서비스 개발 팀은 릴리스 전에 할인 계산 규칙과 사용자가 로그인하여 구매를 완료할 수 있는지를 확인합니다. 각각의 확인에 적합한 테스트를 두 개 고르세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "test-levels",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS 테스트 전략",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "title": "주문 경로 테스트 설계",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

## fundamentals.testing-quality.checkpoint.test-levels.v1
- locale: ko
- revision: 2
- correct: A
- asset SHA: ba5ff06587fc586e1588c9b6b3587749ea5efd18d750939d10da494d36717676
- question SHA: 74554f26ddeb410b066ad0b0b4ae22724b8199f856bfc2809bf12574b46c2dfe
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.test-levels.v1",
  "revision": 2,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "테스트로 확인할 범위 선택",
  "prompt": "개발 담당자는 주문 API를 HTTP 클라이언트, 데이터베이스 및 인증 서비스에 연결했을 때만 발생하는 실패를 확인합니다. 이 통합을 검증하는 테스트 유형을 하나 고르세요.",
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
      "text": "통합 테스트",
      "explanation": "여러 구성 요소 또는 외부 경계 간의 연결을 검증합니다."
    },
    {
      "id": "B",
      "text": "단위 테스트",
      "explanation": "단일 함수의 국소적 규칙을 대상으로 합니다."
    },
    {
      "id": "C",
      "text": "정적 분석(lint)만 수행",
      "explanation": "실행 중 연결을 확인하지 않습니다."
    },
    {
      "id": "D",
      "text": "화면 이미지 비교만 수행",
      "explanation": "HTTP, 데이터베이스 및 인증 경계를 확인할 수 없습니다."
    }
  ],
  "source": {
    "label": "AWS 테스트 전략",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "learning": {
    "reason": "여러 구성 요소 또는 외부 경계 간의 연결을 검증합니다.",
    "concept": "테스트 세분화 경계"
  }
}
```

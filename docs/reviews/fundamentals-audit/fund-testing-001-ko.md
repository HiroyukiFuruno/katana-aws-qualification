## fund-testing-001
- locale: ko
- revision: 2
- correct: A
- asset SHA: ba5ff06587fc586e1588c9b6b3587749ea5efd18d750939d10da494d36717676
- question SHA: 7bba8da1dec869ee142acafcc715f03a7e6e3bfb0e78bc9e47f9ddd2acfb7173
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "단위 테스트는 로컬 규칙을, 통합 테스트는 서비스 경계를, E2E 테스트는 사용 경로를 확인합니다.",
      "explanation": "본문에서 구분한 대상 범위에 해당하는 올바른 설명입니다."
    },
    {
      "id": "B",
      "text": "통합 테스트는 사용자의 화면 조작만 확인합니다.",
      "explanation": "화면에서 시작되는 일련의 사용 경로는 E2E 테스트의 대상이며, 통합 테스트는 API나 DB 등의 경계를 확인합니다."
    },
    {
      "id": "C",
      "text": "단위 테스트가 통과하면 서비스 간 인증과 데이터 형식도 확인된 것입니다.",
      "explanation": "단위 테스트만으로는 실제 서비스 경계를 확인할 수 없습니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-testing-001",
  "objectiveId": "test-levels",
  "prompt": "개발자는 주문 API의 품질을 확인하기 위해 단위 테스트, 통합 테스트 및 E2E 테스트를 구분하여 사용합니다. 올바른 설명을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "test-levels",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS 테스트 전략",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "title": "테스트 세분성 정의",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

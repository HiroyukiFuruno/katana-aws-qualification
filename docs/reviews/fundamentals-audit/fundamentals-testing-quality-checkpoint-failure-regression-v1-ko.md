## fundamentals.testing-quality.checkpoint.failure-regression.v1
- locale: ko
- revision: 2
- correct: B
- asset SHA: ba5ff06587fc586e1588c9b6b3587749ea5efd18d750939d10da494d36717676
- question SHA: 686684441e158e7552bfb0e808900a0e50b99d08027ae174d5eb9c09441f0338
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- display URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html=>https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: 修正対象を変えても再発防止テストを追加し、同じ失敗を回帰検査する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.failure-regression.v1",
  "revision": 2,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "실패를 재현하여 동일한 결함을 감지할 수 있게 하기",
  "prompt": "개발 담당자가 입력 경계값에서 청구 금액을 잘못 계산하는 결함을 프로덕션에서 확인했습니다. 수정 후 동일한 결함의 재발을 감지하기 위한 절차를 하나 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "failure-regression",
  "sectionId": "failure-regression",
  "application": "integrate",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "로그를 삭제하고 모든 코드를 다시 작성한다",
      "explanation": "증거와 검증 가능성을 잃게 됩니다."
    },
    {
      "id": "B",
      "text": "최소 입력을 고정하고 원인을 수정한 후 회귀 테스트를 추가한다",
      "explanation": "재현, 수정, 회귀 테스트로 고정하는 순서로 재발을 감지할 수 있습니다."
    },
    {
      "id": "C",
      "text": "수정 완료로 보고하고 테스트를 추가하지 않는다",
      "explanation": "동일한 조건에서의 재발을 감지할 수 없습니다."
    },
    {
      "id": "D",
      "text": "모든 외부 경계를 모킹한다",
      "explanation": "실제 통합 문제를 숨깁니다."
    }
  ],
  "source": {
    "label": "AWS 지속적 통합 가이드",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "재현, 수정, 회귀 테스트로 고정하는 순서로 재발을 감지할 수 있습니다.",
    "concept": "회귀 방지 순서"
  }
}
```

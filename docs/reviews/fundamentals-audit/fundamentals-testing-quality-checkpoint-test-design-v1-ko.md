## fundamentals.testing-quality.checkpoint.test-design.v1
- locale: ko
- revision: 3
- correct: A,B
- asset SHA: ba5ff06587fc586e1588c9b6b3587749ea5efd18d750939d10da494d36717676
- question SHA: 11fdf510319ebb312853932f9f3fdff4ca60bab58c17aa0f7a1670a867e1445f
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
- condition-change: 条件変更: test dataを変えても局所規則・境界・利用経路の目的を分離して設計する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.test-design.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "입력, 전제 조건 및 예상 값을 정하여 재현할 수 있게 하기",
  "prompt": "개발 담당자가 적용 날짜에 따라 세율이 변경되는 계산을 회귀 테스트합니다. 재현성을 높이는 조합을 두 개 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "objectiveId": "test-design",
  "sectionId": "test-design",
  "application": "apply",
  "correct": [
    "A",
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "적용 날짜, 세율, 금액 및 예상 값을 고정한다",
      "explanation": "동일한 조건에서 다시 실행할 수 있습니다."
    },
    {
      "id": "B",
      "text": "각 날짜와 시간에 해당하는 세율과 예상 값의 대응표를 고정한다",
      "explanation": "시간에 따른 분기를 재현할 수 있습니다."
    },
    {
      "id": "C",
      "text": "실행 결과에서 예상 값을 생성한다",
      "explanation": "오류를 감지할 수 없습니다."
    },
    {
      "id": "D",
      "text": "실패 시 입력과 예상 값을 저장하지 않는다",
      "explanation": "재현에 필요한 정보가 손실됩니다."
    }
  ],
  "source": {
    "label": "AWS 지속적 통합 가이드",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "동일한 조건에서 다시 실행할 수 있습니다. 시간에 따른 분기를 재현할 수 있습니다.",
    "concept": "재현 가능한 입력"
  }
}
```

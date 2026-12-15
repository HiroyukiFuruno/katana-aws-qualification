## fund-testing-011
- locale: ko
- revision: 3
- correct: D
- asset SHA: ba5ff06587fc586e1588c9b6b3587749ea5efd18d750939d10da494d36717676
- question SHA: 089c868958bde28b6f2a710af4cb86eed8cf3b6fd34b65d7fa8d834e55409983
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: CI段階を変えても変更を早期検証し、後段だけに失敗を先送りしない。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "요청 입력, 실제 HTTP 응답, 실패 시 로그, 대상 커밋을 기록합니다.",
      "explanation": "원인 분리와 재현에 필요한 조건을 남깁니다."
    },
    {
      "id": "B",
      "text": "같은 입력으로 재현되는 최소 테스트로 범위를 좁히고, 로그에서 예상과 처음 달라진 처리를 조사합니다.",
      "explanation": "연쇄적으로 발생한 후속 오류와 최초 이상을 구분할 수 있습니다."
    },
    {
      "id": "C",
      "text": "직전의 성공 커밋과 현재 커밋을 같은 조건에서 실행해 변경의 영향을 조사하고, 수정 후 같은 조건의 회귀 테스트를 추가합니다.",
      "explanation": "실행 조건을 맞추면 변경의 영향을 조사하기 쉽고, 회귀 테스트로 같은 결함의 재발을 확인할 수 있습니다."
    },
    {
      "id": "D",
      "text": "원인을 조사하기 전에 실패한 테스트를 비활성화하여 CI를 통과시킵니다.",
      "explanation": "실패를 감지할 수 없게 되어 변경의 영향을 확인할 수 없습니다."
    }
  ],
  "correct": [
    "D"
  ],
  "id": "fund-testing-011",
  "objectiveId": "failure-regression",
  "prompt": "주문 API 개발 담당자가 주문 확정 처리를 변경했는데, CI 통합 테스트에서 정상적으로 HTTP 201을 반환하는 주문 요청에 HTTP 500이 반환되었습니다. 직전 커밋에서는 같은 테스트가 성공했습니다. 원인을 조사하고 재발을 방지하기 위한 대응으로 적절하지 않은 것을 하나 고르세요.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS 지속적 통합 가이드",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "실패 증적 처리",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

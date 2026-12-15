## fund-testing-005
- locale: ko
- revision: 2
- correct: B
- asset SHA: ba5ff06587fc586e1588c9b6b3587749ea5efd18d750939d10da494d36717676
- question SHA: 439ba4e01531f4566a20de749bcc3b1a8f9ade027e17f636f30038d5cc420802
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
- condition-change: 条件変更: テスト失敗時も結果を隠さず、品質ゲートと原因追跡可能なレポートを維持する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "실행 후 세금 포함 금액을 다음 실행의 기대값으로 저장한다.",
      "explanation": "실제 결과로 기대값을 만들면 계산 결함을 감지할 수 없습니다."
    },
    {
      "id": "B",
      "text": "사양에서 적용 날짜와 시간, 세율, 세전 금액, 기대 세금 포함 금액을 고정한다.",
      "explanation": "시간을 포함한 입력과 기대값을 미리 고정하면 동일한 조건에서 다시 실행할 수 있습니다."
    },
    {
      "id": "C",
      "text": "경계 날짜와 시간의 사례를 일반 값에 통합하고 한 건만 확인한다.",
      "explanation": "세율이 전환되는 경계는 별도의 사례로 확인해야 합니다."
    },
    {
      "id": "D",
      "text": "실패 시 입력과 실제 결과를 기록하지 않고 시간만 업데이트하여 다시 실행한다.",
      "explanation": "재현 조건과 원인 조사를 위한 증거를 잃게 됩니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-005",
  "objectiveId": "test-design",
  "prompt": "개발 담당자는 세율이 전환되는 날짜와 시간이 포함된 주문 계산을 검증합니다. 재현 가능하게 만드는 올바른 방법을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS 지속적 통합 가이드",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "세율 변경 테스트",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

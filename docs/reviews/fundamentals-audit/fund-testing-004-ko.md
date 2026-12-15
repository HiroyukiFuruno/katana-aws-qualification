## fund-testing-004
- locale: ko
- revision: 3
- correct: C,D
- asset SHA: ba5ff06587fc586e1588c9b6b3587749ea5efd18d750939d10da494d36717676
- question SHA: bf5bc1f873101ee14678c41d20522dcb06852bb87d111424ebced9f5ada41e5f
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
- condition-change: 条件変更: branchや変更頻度を変えてもCIで自動テストと品質確認を継続する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "상품, 배송지, 주문 시각, 기대 배송비를 각각의 테스트 케이스에 기록합니다.",
      "explanation": "입력, 시각, 기대값을 기록하면 같은 주문 조건에서 배송비를 재검증할 수 있습니다."
    },
    {
      "id": "B",
      "text": "테스트 중 사용할 시각을 제어하고 시간대를 명시합니다.",
      "explanation": "시각과 시간대를 맞추면 배송비가 전환되기 전후를 같은 조건으로 재현할 수 있습니다."
    },
    {
      "id": "C",
      "text": "기대 배송비에 해당 실행에서 주문 API가 반환한 값을 설정합니다.",
      "explanation": "구현 오류도 기대값에 포함되므로 사양에 따라 정해야 합니다."
    },
    {
      "id": "D",
      "text": "실패 시 실행 날짜만 기록하고 주문 시각과 시간대는 남기지 않습니다.",
      "explanation": "조건을 재현할 수 없습니다."
    },
    {
      "id": "E",
      "text": "경계 직전과 직후의 주문을 별도의 테스트 케이스로 실행합니다.",
      "explanation": "경계의 어느 쪽에서 실패했는지 파악하기 쉽습니다."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-testing-004",
  "objectiveId": "test-design",
  "prompt": "온라인 쇼핑 사이트의 테스트 담당자가 일본 시간 자정을 기준으로 배송비가 바뀌는 주문 API의 변경을 검증합니다. 변경 후에도 같은 상품을 23:59:59와 다음 날 00:00:01에 주문했을 때의 배송비를 재현하려고 합니다. 테스트 설계로 잘못된 것을 두 개 고르세요.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "test-design",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS 지속적 통합 가이드",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "재현 가능한 테스트",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

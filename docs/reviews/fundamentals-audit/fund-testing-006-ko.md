## fund-testing-006
- locale: ko
- revision: 2
- correct: A,E
- asset SHA: ba5ff06587fc586e1588c9b6b3587749ea5efd18d750939d10da494d36717676
- question SHA: 5a75e24a4574d6c389efba244399cfd0277cb60a86b384c7932ce26a2393429b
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
- condition-change: 条件変更: flaky testや環境差を変えても無条件retryで成功扱いにせず、再現性と失敗原因を確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "테스트 데이터를 격리하고 실패 시 입력, 실제 결과, 커밋, 검증 환경을 저장한다.",
      "explanation": "이를 통해 다른 실행으로 인한 오염을 방지하고 동일한 실패 조건을 조사할 수 있습니다."
    },
    {
      "id": "B",
      "text": "배송 API의 실제 인증과 데이터 형식을 단위 테스트 목으로만 대체한다.",
      "explanation": "통합 테스트의 목적인 실제 서비스 경계를 확인할 수 없습니다."
    },
    {
      "id": "C",
      "text": "실패할 때마다 기대값을 배송 API의 실제 응답에 맞춘다.",
      "explanation": "기대값을 실제 결과에 맞추면 계약 위반을 감지할 수 없습니다."
    },
    {
      "id": "D",
      "text": "공유 테스트 데이터를 그대로 사용하고 실패 후 정리를 생략한다.",
      "explanation": "다른 실행이 데이터를 변경하여 우연히 통과하거나 실패할 수 있습니다."
    },
    {
      "id": "E",
      "text": "준비, 실행, 정리를 설계하고 실제 경계에서 기대값을 비교한다.",
      "explanation": "실제 경계를 검증하면서 검증 환경과 증거를 재사용 가능하게 유지할 수 있습니다."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-testing-006",
  "objectiveId": "test-design",
  "prompt": "테스트 담당자는 주문 서비스와 배송 API를 연결하는 통합 테스트의 간헐적 실패를 조사합니다. 재현 가능한 조사와 검증을 위한 올바른 방법을 두 가지 선택하세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS 지속적 통합 가이드",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "외부 경계를 포함한 재실행",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

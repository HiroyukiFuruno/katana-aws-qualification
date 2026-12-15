## fund-testing-010
- locale: ko
- revision: 2
- correct: C
- asset SHA: ba5ff06587fc586e1588c9b6b3587749ea5efd18d750939d10da494d36717676
- question SHA: 10b902a98945c1b5e52f1c528798c550b9339c211f59dfcd3bf042fe12b4609d
- source URLs: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display sources: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html=>https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: test report保存先を変えても実行結果と失敗詳細を保持する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "실패 로그를 저장하지 않고 모든 테스트를 다시 실행하기만 하면 원인을 알 수 있습니다.",
      "explanation": "로그나 재현 조건이 없으면 원인을 좁히기 어려워집니다."
    },
    {
      "id": "B",
      "text": "같은 입력의 결함이 재발해도 수동 기억만으로 감지할 수 있게 합니다.",
      "explanation": "재발 감지를 사람의 기억에 맡길 수는 없습니다."
    },
    {
      "id": "C",
      "text": "수정을 확인한 입력과 기대값을 CI 필수 테스트에 추가하여 동일한 조건에서 재발을 자동으로 감지합니다.",
      "explanation": "실패를 재현한 입력을 변경할 때마다 실행되는 검사에 추가하면 결함이 다시 발생했을 때 발견할 수 있습니다."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-testing-010",
  "objectiveId": "failure-regression",
  "prompt": "개발자가 특정 입력에서 청구 금액이 잘못 계산되는 결함을 수정했습니다. 실패한 최소 입력과 기대값을 회귀 테스트로 남기는 목적 하나를 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "failure-regression",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodeBuild의 테스트 보고서",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "회귀 테스트의 목적",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

## fund-testing-007
- locale: ko
- revision: 2
- correct: B
- asset SHA: ba5ff06587fc586e1588c9b6b3587749ea5efd18d750939d10da494d36717676
- question SHA: e1580b04e5ae948e33fda2e71d0739c4f305f35d9331a20b4817ee6287ad3baf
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
- condition-change: 条件変更: report形式を変えてもCodeBuildでテスト結果を収集し可視化する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "필수 검사와 합격 기준을 충족하지 못한 변경 사항은 다음 환경으로 배포하지 않습니다.",
      "explanation": "이는 품질 게이트의 올바른 역할입니다."
    },
    {
      "id": "B",
      "text": "테스트를 실행했다는 사실만으로 결과와 관계없이 품질 게이트를 통과시킵니다.",
      "explanation": "이는 잘못된 설명입니다. 테스트 실행 여부가 아니라 필수 검사의 결과와 임계값을 기준으로 판단합니다."
    },
    {
      "id": "C",
      "text": "품질 게이트에는 실패 시 중지 조건과 감사 추적을 저장할 위치가 포함되어야 합니다.",
      "explanation": "중지와 조사를 재현하기 위한 올바른 설계입니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-007",
  "objectiveId": "quality-gates",
  "prompt": "릴리스 담당자는 검증 환경의 결과를 바탕으로 프로덕션에 배포할지 결정합니다. 품질 게이트에 대한 잘못된 설명을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Test reports in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "품질 게이트 정의",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

## fundamentals.testing-quality.checkpoint.quality-gates.v1
- locale: ko
- revision: 3
- correct: A,C
- asset SHA: ba5ff06587fc586e1588c9b6b3587749ea5efd18d750939d10da494d36717676
- question SHA: 5606d332df782690a3ba0a1fdbd44ae32c194cc08471fb0b1ad1bc44c03c462e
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: gate閾値を変えても失敗を無視せず、reportに基づき合否判定する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.quality-gates.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "테스트 결과를 다음 단계로 진행하는 조건으로 사용하기",
  "prompt": "릴리스 담당자는 필수 타입 검사와 통합 테스트를 포함하는 품질 게이트를 사용하여 프로덕션 배포 여부를 결정합니다. 중지 조건을 두 개 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "objectiveId": "quality-gates",
  "sectionId": "quality-gates",
  "application": "apply",
  "correct": [
    "A",
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "필수 통합 테스트 하나가 실패한다",
      "explanation": "필수 검사의 실패는 중지 조건입니다."
    },
    {
      "id": "B",
      "text": "선택 사항인 설명문의 표현이 조금 다르다",
      "explanation": "명시된 필수 조건이 아닙니다."
    },
    {
      "id": "C",
      "text": "필수 타입 검사가 실패하고 보고서가 저장된다",
      "explanation": "실패와 증거를 확인한 후 중지합니다."
    },
    {
      "id": "D",
      "text": "모든 테스트가 성공했으므로 아티팩트 식별을 생략한다",
      "explanation": "테스트 성공과 아티팩트 동일성은 별개의 조건입니다."
    }
  ],
  "source": {
    "label": "AWS CodeBuild의 테스트 보고서",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "learning": {
    "reason": "필수 검사의 실패는 중지 조건입니다. 실패와 증거를 확인한 후 중지합니다.",
    "concept": "필수 품질 게이트"
  }
}
```

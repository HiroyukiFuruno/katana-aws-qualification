## fund-testing-008
- locale: ko
- revision: 2
- correct: B,D
- asset SHA: ba5ff06587fc586e1588c9b6b3587749ea5efd18d750939d10da494d36717676
- question SHA: b293ce39099791721c848a26f07352fb107f4e480ed074cf85c25f3ae5e00efd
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
- condition-change: 条件変更: suiteを分割してもテスト結果を統合し、失敗を欠落させない。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "품질 게이트를 불합격 처리하고 다음 환경으로의 배포를 중지한 후 CodeBuild 보고서를 저장합니다.",
      "explanation": "필수 검사가 실패하거나 임계값에 도달하지 못하면 후속 단계를 중지하고 증거를 보존하는 것이 올바른 대응입니다."
    },
    {
      "id": "B",
      "text": "릴리스 일정을 지키기 위해 이번에만 커버리지 임계값을 낮춥니다.",
      "explanation": "잘못된 대응입니다. 결과에 맞춰 기준을 낮추면 품질 게이트의 의미가 사라집니다."
    },
    {
      "id": "C",
      "text": "CodeBuild buildspec 파일의 reports에 지정된 테스트 보고서를 조사하고 대상 커밋과 실행 환경을 확인합니다.",
      "explanation": "보고서와 실행 조건을 연결하면 실패율과 원인 추세를 조사할 수 있습니다."
    },
    {
      "id": "D",
      "text": "불합격 보고서를 삭제하고 재실행 성공만 성공의 근거로 삼습니다.",
      "explanation": "잘못된 대응입니다. 실패 보고서를 삭제하면 원인과 재실행의 근거를 잃게 됩니다."
    },
    {
      "id": "E",
      "text": "원인을 수정한 후 동일한 필수 조건으로 다시 실행합니다.",
      "explanation": "정의된 조건을 유지하면 판단을 재현할 수 있습니다."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-testing-008",
  "objectiveId": "quality-gates",
  "prompt": "릴리스 담당자가 CodeBuild에서 필수 통합 테스트 실패와 커버리지 미달을 감지했습니다. 프로덕션 배포 전에 취할 조치 중 잘못된 두 가지를 선택하세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeBuild의 테스트 보고서",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "CodeBuild 보고서 운영",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

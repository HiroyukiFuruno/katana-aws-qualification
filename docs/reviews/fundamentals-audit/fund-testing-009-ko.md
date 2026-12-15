## fund-testing-009
- locale: ko
- revision: 4
- correct: A,B
- asset SHA: ba5ff06587fc586e1588c9b6b3587749ea5efd18d750939d10da494d36717676
- question SHA: 1e9fa5fe114c95f34b2b725eae9dd726eaf5ea9394ad596860e1b8aec1f326a6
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
- condition-change: 条件変更: quality gate条件を変えても成功件数だけでなく失敗/未実行を判定する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "프로덕션으로 진행할 후보 커밋에 필수 통합 테스트를 실행하고, 성공 여부를 릴리스 가능 여부의 판정에 사용합니다.",
      "explanation": "배포 후보와 같은 커밋의 결과를 사용하면 후보가 필수 검사에 합격했는지 확인할 수 있습니다."
    },
    {
      "id": "B",
      "text": "테스트 결과 원시 데이터를 Amazon S3로 출력하고, 커밋 SHA와 CodeBuild 빌드 ID를 연결하여 90일 후 감사까지 보존합니다.",
      "explanation": "결과와 빌드를 연결해 보존하면 90일 후에도 배포한 변경의 검사 결과를 추적할 수 있습니다."
    },
    {
      "id": "C",
      "text": "후보 커밋의 테스트가 실패해도 직전 커밋이 성공했다면 후보를 프로덕션으로 진행합니다.",
      "explanation": "이전 커밋의 결과로는 후보의 요구 사항을 확인할 수 없습니다."
    },
    {
      "id": "D",
      "text": "감사 당일에는 CodeBuild의 표준 테스트 보고서만 확인하면 됩니다.",
      "explanation": "표준 보고서는 생성 후 30일이 지나면 만료됩니다."
    },
    {
      "id": "E",
      "text": "테스트 결과는 저장하지만 커밋이나 빌드와 연결하지 않습니다.",
      "explanation": "어떤 후보의 검사 결과인지 추적할 수 없습니다."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-testing-009",
  "objectiveId": "quality-gates",
  "prompt": "릴리스 책임자가 스테이징 환경에서 사용할 후보 커밋을 AWS CodeBuild로 검증합니다. 필수 통합 테스트가 성공한 경우에만 프로덕션으로 진행하고, 90일 후 감사에서도 어떤 커밋이 검사를 통과했는지 확인할 수 있어야 합니다. 두 요구 사항을 모두 충족하는 대응을 두 개 고르세요.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodeBuild의 테스트 보고서",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "승격 판단의 증거",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

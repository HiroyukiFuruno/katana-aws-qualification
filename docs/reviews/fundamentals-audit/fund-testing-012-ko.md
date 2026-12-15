## fund-testing-012
- locale: ko
- revision: 4
- correct: B,C
- asset SHA: ba5ff06587fc586e1588c9b6b3587749ea5efd18d750939d10da494d36717676
- question SHA: 7fc73b5cd2e9e4dd96e4143e25bd748aeb5cbaf8b31595174b2e5247e1b0f3eb
- source URLs: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- AWS URL: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- display URL: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- display sources: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html=>https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: 並列度を変えてもテスト分割と結果集約、相互依存の扱いを確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "검증 환경을 분리하고, 외부 데이터베이스를 공유하더라도 테스트마다 사용하는 레코드를 분리한다.",
      "explanation": "검증 환경을 분리하더라도 동일한 외부 데이터베이스를 참조하면 테스트끼리 같은 행을 변경할 수 있습니다. 각 테스트가 사용하는 데이터를 분리하면 간섭을 방지할 수 있습니다."
    },
    {
      "id": "B",
      "text": "모든 테스트에서 동일한 배송지 레코드를 공유하고 실행 순서에 맡긴다.",
      "explanation": "이는 재현 가능성을 저해합니다. 서로 다른 테스트가 동일한 데이터를 변경하면 우연히 통과하거나 실패할 수 있습니다."
    },
    {
      "id": "C",
      "text": "실패 시 정리를 생략하고 다음 실행에도 중간 데이터를 남긴다.",
      "explanation": "이는 재현 가능성을 저해합니다. 남은 데이터가 다음 실행의 조건을 바꾸기 때문입니다."
    },
    {
      "id": "D",
      "text": "준비, 실행, 정리 및 결과 보고를 테스트 절차에 포함한다.",
      "explanation": "동일한 조건을 다시 실행하고 결과 증적을 남길 수 있는 올바른 설계입니다."
    },
    {
      "id": "E",
      "text": "실패 시 입력값, 검증 환경 및 로그를 저장하여 원인 조사에 사용한다.",
      "explanation": "재현 조건을 보존하고 다음 조사와 회귀 테스트에 사용할 수 있는 올바른 대응입니다."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-testing-012",
  "objectiveId": "failure-regression",
  "prompt": "품질 담당자는 동일한 데이터베이스에 쓰기 작업을 수행하는 통합 테스트와 E2E 테스트를 병렬로 실행하고, 실패했을 때 개별 테스트를 재현할 수 있도록 설계합니다. 이 요구사항에 대해 잘못된 것을 두 개 고르세요.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeBuild에서 병렬 테스트 실행",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html"
  },
  "title": "IT/E2E 부작용 관리",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```

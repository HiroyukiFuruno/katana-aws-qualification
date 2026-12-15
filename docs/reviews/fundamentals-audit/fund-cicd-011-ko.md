## fund-cicd-011
- locale: ko
- revision: 4
- correct: A
- asset SHA: ddacf8ed31087d49057d2dbc6968003285759b1c8d5d4284f299dd6896457fb2
- question SHA: 68668898bd72a70710f92dca78bf2f085402dc4e2a468f7a1d54b3304a75dc48
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: retry/rollbackを変えても失敗を隠さずpipeline stateを記録する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "예정된 시간을 우선하여 프로덕션에 배포하고 나중에 원인을 조사합니다.",
      "explanation": "이는 잘못된 대응입니다. 품질 게이트를 충족하지 못하면 영향을 확산하지 않도록 다음 환경으로의 배포를 중지해야 합니다."
    },
    {
      "id": "B",
      "text": "다음 환경으로의 배포를 중지하고 정상 버전을 유지하면서 실패 원인을 조사합니다.",
      "explanation": "기준을 충족하지 못하면 후속 단계로 진행하지 않고 정상 버전과 테스트 증적을 보존합니다."
    },
    {
      "id": "C",
      "text": "정해진 조건을 유지한 채 수정 후 동일한 테스트를 다시 실행합니다.",
      "explanation": "원인을 수정한 후 동일한 품질 게이트 조건으로 확인하는 것이 올바른 대응입니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cicd-011",
  "objectiveId": "cicd-4",
  "prompt": "검증 환경에서 필수 테스트가 실패했고 오류율도 품질 게이트 기준을 초과했습니다. 릴리스 책임자의 대응으로 잘못된 것을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline stages",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "검증 환경이 합격 기준을 충족하지 못한 경우",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

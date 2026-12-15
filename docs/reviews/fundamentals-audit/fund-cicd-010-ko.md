## fund-cicd-010
- locale: ko
- revision: 4
- correct: B
- asset SHA: ddacf8ed31087d49057d2dbc6968003285759b1c8d5d4284f299dd6896457fb2
- question SHA: c87af571adfe192a6f0047dfb02f8d40dadc7f6191f626c6d5fa114cf774c036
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
- condition-change: 条件変更: pipeline構成を変えてもexecution履歴とstage状態を追跡する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "테스트를 실행했다는 사실만으로 결과와 관계없이 다음 단계로 진행시키는 중지 지점입니다.",
      "explanation": "품질 게이트는 테스트 실행 여부가 아니라 결과가 정해진 조건을 충족하는지를 기준으로 판단합니다."
    },
    {
      "id": "B",
      "text": "정해진 테스트와 합격 기준을 충족하지 못한 아티팩트가 다음 환경에 배포되지 않도록 하는 중지 지점입니다.",
      "explanation": "이것이 품질 게이트의 올바른 역할입니다."
    },
    {
      "id": "C",
      "text": "예정된 시간을 지키기 위해 기준을 충족하지 못하면 그 자리에서 임계값을 낮추는 메커니즘입니다.",
      "explanation": "기준을 충족하지 못했을 때 근거 없이 조건을 낮추면 품질 게이트의 의미를 잃습니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cicd-010",
  "objectiveId": "cicd-4",
  "prompt": "릴리스 담당자는 검증 환경의 결과를 바탕으로 프로덕션에 배포할지 결정합니다. 품질 게이트에 대한 올바른 설명을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline stages",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "title": "품질 게이트의 중지 조건",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

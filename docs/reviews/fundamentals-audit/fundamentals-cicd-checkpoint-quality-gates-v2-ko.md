## fundamentals.cicd.checkpoint.quality-gates.v2
- locale: ko
- revision: 2
- correct: A
- asset SHA: ddacf8ed31087d49057d2dbc6968003285759b1c8d5d4284f299dd6896457fb2
- question SHA: 6d2d8432608f8ccac3ba3362716a151a007826f1316116979b32442933c27576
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: gate条件を変えても失敗を無視せずpipelineを停止/記録する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.quality-gates.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "다음 단계로 진행하기 위한 조건 정의",
  "prompt": "릴리스 담당자가 검증 환경의 필수 테스트가 합격 기준을 충족하지 못했음을 확인했습니다. 다음에 취할 조치를 하나 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-4",
  "sectionId": "quality-gates",
  "application": "judgment",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "다음 환경으로의 배포를 중지하고 정상 버전을 유지하면서 원인을 조사합니다.",
      "explanation": "품질 게이트는 요구 사항을 충족하지 못한 아티팩트가 이후 단계로 진행되지 않도록 하는 중지 조건입니다."
    },
    {
      "id": "B",
      "text": "예정된 시간이 되었으므로 프로덕션으로의 배포를 계속합니다.",
      "explanation": "충족되지 않은 조건을 무시하는 것입니다."
    },
    {
      "id": "C",
      "text": "감사 추적을 남기지 않고 기준을 낮춥니다.",
      "explanation": "재현 가능한 운영이 아닙니다."
    }
  ],
  "source": {
    "label": "AWS CodePipeline stages",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "learning": {
    "reason": "품질 게이트를 충족하지 못하면 중지하고 조사합니다.",
    "concept": "품질 게이트"
  }
}
```

## fundamentals.cicd.checkpoint.continuous-integration.v2
- locale: ko
- revision: 2
- correct: A
- asset SHA: ddacf8ed31087d49057d2dbc6968003285759b1c8d5d4284f299dd6896457fb2
- question SHA: 12f1790afa14664450729840d9f47696aae4df4e0461b7c15322daefd3dcc934
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: source変更頻度を変えても統合後の自動build/testを継続する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.continuous-integration.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "변경 사항을 작게 통합하고 즉시 검사하기",
  "prompt": "개발 팀이 변경 사항을 등록한 직후 주문 API의 자동 테스트가 실패했습니다. 지속적 통합 프로세스의 일부로 수행해야 할 조치를 하나 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-1",
  "sectionId": "continuous-integration",
  "application": "recall",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "다음 환경으로의 배포를 중지하고 수정 후 동일한 테스트를 다시 실행합니다",
      "explanation": "실패를 조기에 중지하고 수정 사항을 검증합니다."
    },
    {
      "id": "B",
      "text": "실패를 무시하고 프로덕션에 배포합니다",
      "explanation": "이는 CI의 목적에 어긋납니다."
    },
    {
      "id": "C",
      "text": "테스트를 삭제합니다",
      "explanation": "결함을 더 이상 감지할 수 없습니다."
    }
  ],
  "source": {
    "label": "AWS CodePipeline 개념",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "learning": {
    "reason": "CI 실패는 후속 단계를 중지합니다.",
    "concept": "CI"
  }
}
```

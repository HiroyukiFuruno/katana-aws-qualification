## fundamentals.cicd.checkpoint.artifacts-promotion.v2
- locale: ko
- revision: 2
- correct: C
- asset SHA: ddacf8ed31087d49057d2dbc6968003285759b1c8d5d4284f299dd6896457fb2
- question SHA: 1ac420b94cdcc9a7ac5f0ab0b1b7d88407cabc29d269fe4e5c053e4578142755
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: artifactを変えても同じ検証済み成果物をpromotionする。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.artifacts-promotion.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "검증된 아티팩트를 그대로 프로덕션으로 전달하기",
  "prompt": "릴리스 담당자는 검증 환경에서 테스트를 통과한 주문 API의 배포 아티팩트를 프로덕션에 배포합니다. 검증된 아티팩트를 프로덕션에서 사용하는 방법을 하나 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-3",
  "sectionId": "artifacts-promotion",
  "application": "recall",
  "correct": [
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "프로덕션에서 다시 빌드한다",
      "explanation": "테스트한 아티팩트와 차이가 생길 수 있습니다."
    },
    {
      "id": "B",
      "text": "“latest” 태그만 참조한다",
      "explanation": "실제 아티팩트를 고정할 수 없습니다."
    },
    {
      "id": "C",
      "text": "동일한 다이제스트 또는 버전의 아티팩트를 다음 환경으로 배포한다",
      "explanation": "테스트 대상 아티팩트와 배포 대상 아티팩트를 동일하게 유지할 수 있습니다."
    }
  ],
  "source": {
    "label": "AWS CodePipeline 아티팩트",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "learning": {
    "reason": "동일한 아티팩트를 환경 간에 승격합니다.",
    "concept": "승격"
  }
}
```

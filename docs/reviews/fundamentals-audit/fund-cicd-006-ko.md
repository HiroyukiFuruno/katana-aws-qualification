## fund-cicd-006
- locale: ko
- revision: 4
- correct: A,D
- asset SHA: ddacf8ed31087d49057d2dbc6968003285759b1c8d5d4284f299dd6896457fb2
- question SHA: 0434ae0be932bbbfd6e426ea7b951aee62ea65c79883320ef38efa25ee435d48
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html|https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: pipeline actionを変えても各stageの入力/出力と失敗停止を検証する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "이 방식은 지속적 배포이며, 정의된 품질 게이트를 통과한 변경 사항을 자동으로 배포합니다.",
      "explanation": "사람의 승인 없이 프로덕션까지 자동으로 배포하는 방식은 지속적 배포입니다."
    },
    {
      "id": "B",
      "text": "지속적 전달이므로 반드시 사람의 승인 없이 프로덕션까지 자동으로 배포됩니다.",
      "explanation": "전달은 릴리스 가능한 상태임을 의미하며, 프로덕션에 자동 배포된다는 뜻은 아닙니다."
    },
    {
      "id": "C",
      "text": "자동 배포를 선택했으므로 품질 게이트 실패를 기록하지 않고 다음 단계로 진행합니다.",
      "explanation": "자동 배포를 사용하더라도 품질 게이트를 충족하지 못하면 다음 단계를 중지해야 합니다."
    },
    {
      "id": "D",
      "text": "프로덕션에 배포되는 아티팩트가 검증 환경에서 테스트한 아티팩트와 동일한지 식별자로 확인합니다.",
      "explanation": "배포 방식과 관계없이 테스트한 실체와 배포한 실체를 추적할 수 있습니다."
    },
    {
      "id": "E",
      "text": "환경 차이별로 프로덕션용 아티팩트를 다시 빌드한 후 자동으로 배포합니다.",
      "explanation": "다시 빌드하면 테스트를 마친 실체와 차이가 생깁니다."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-006",
  "objectiveId": "cicd-2",
  "prompt": "결제 팀은 사람의 승인 없이 테스트를 마친 아티팩트를 프로덕션까지 자동으로 배포합니다. 본문에 맞는 올바른 조치를 두 가지 선택하세요.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline concepts",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "배포 방식 선택",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

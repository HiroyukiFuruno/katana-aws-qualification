## fund-cicd-005
- locale: ko
- revision: 4
- correct: B
- asset SHA: ddacf8ed31087d49057d2dbc6968003285759b1c8d5d4284f299dd6896457fb2
- question SHA: 4182424d4ba8dc203cef3b258d0a3cdadc6341d72e93a2207324a9f9df45f5c1
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: change scopeを変えてもapproval通知と判断記録を保持する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "자동 테스트를 불필요하게 만들고 승인자의 인상만으로 진행한다.",
      "explanation": "수동 승인은 자동 테스트를 대신할 수 없습니다."
    },
    {
      "id": "B",
      "text": "변경 영향, 변경 창 및 모니터링 계획을 확인한 후 진행 여부를 판단한다.",
      "explanation": "수동 승인을 배포 전의 책임 있는 판단 지점으로 사용할 수 있습니다."
    },
    {
      "id": "C",
      "text": "승인 후 프로덕션 전용 아티팩트를 다시 빌드한다.",
      "explanation": "이렇게 하면 테스트한 아티팩트와 차이가 생기므로 승인의 목적이 아닙니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cicd-005",
  "objectiveId": "cicd-2",
  "prompt": "릴리스 책임자는 검증 환경에서 테스트한 웹 애플리케이션을 프로덕션에 배포합니다. 수동 승인의 적절한 사용 방법을 한 가지 선택하세요.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS CodePipeline 승인",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "title": "프로덕션 전 승인",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

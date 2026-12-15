## fundamentals.cicd.checkpoint.delivery-deployment.v2
- locale: ko
- revision: 2
- correct: B
- asset SHA: ddacf8ed31087d49057d2dbc6968003285759b1c8d5d4284f299dd6896457fb2
- question SHA: 3d607555225c35fc5f0810a4b60fd89814a02b00a5aa2c832de3bb903066f7cd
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: target環境を変えても承認後のみdeploymentへ進める。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.delivery-deployment.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "지속적 전달과 지속적 배포 구분하기",
  "prompt": "운영 팀은 테스트된 변경 사항을 언제든 릴리스할 수 있는 상태로 유지하고, 담당자가 승인한 경우에만 프로덕션에 적용합니다. 이 정책에 맞는 항목을 하나 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-2",
  "sectionId": "delivery-deployment",
  "application": "recall",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "지속적 배포",
      "explanation": "사람의 승인 없이 변경 사항을 프로덕션까지 자동으로 배포하는 방식입니다."
    },
    {
      "id": "B",
      "text": "지속적 전달",
      "explanation": "언제든 릴리스할 수 있는 상태를 유지합니다."
    },
    {
      "id": "C",
      "text": "수동 재빌드",
      "explanation": "배포 가능한 상태의 정의가 아닙니다."
    }
  ],
  "source": {
    "label": "AWS CodePipeline 승인",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "learning": {
    "reason": "delivery는 릴리스 가능한 상태를 의미합니다.",
    "concept": "지속적 전달"
  }
}
```

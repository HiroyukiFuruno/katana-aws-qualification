## fund-cicd-008
- locale: ko
- revision: 4
- correct: A,D
- asset SHA: ddacf8ed31087d49057d2dbc6968003285759b1c8d5d4284f299dd6896457fb2
- question SHA: 95f17d9948e80224a6ff75a5709f2b85b3904daedb32f95d174c8b1aeaaa8f21
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html|https://docs.aws.amazon.com/codepipeline/latest/userguide/reference-pipeline-structure.html|https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: build出力を変えてもartifactの生成/受け渡しを明示し、手動再作成に依存しない。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "릴리스 담당자의 기억만을 아티팩트와 테스트의 대응 관계를 보여 주는 증적으로 사용합니다.",
      "explanation": "이는 잘못된 설명입니다. 재현 가능한 증적이 아닙니다."
    },
    {
      "id": "B",
      "text": "소스 커밋, 아티팩트 버전 또는 다이제스트, 테스트 결과를 저장합니다.",
      "explanation": "변경 사항, 배포한 아티팩트, 테스트 결과를 연결하는 올바른 조치입니다."
    },
    {
      "id": "C",
      "text": "검증 환경에서 테스트한 다이제스트를 프로덕션 배포에서도 사용합니다.",
      "explanation": "테스트 대상과 배포 대상을 동일하게 유지하는 올바른 조치입니다."
    },
    {
      "id": "D",
      "text": "프로덕션용으로 다시 빌드한 아티팩트를 테스트한 아티팩트와 동일한 것으로 기록합니다.",
      "explanation": "이는 잘못된 설명입니다. 다시 빌드한 아티팩트는 테스트한 아티팩트와 다를 수 있습니다."
    },
    {
      "id": "E",
      "text": "환경별 연결 대상을 외부 구성으로 제공하고 아티팩트 자체는 변경하지 않습니다.",
      "explanation": "동일한 아티팩트를 유지하면서 환경 차이를 처리하는 올바른 조치입니다."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-cicd-008",
  "objectiveId": "cicd-3",
  "prompt": "감사 담당자는 프로덕션에 배포한 아티팩트와 테스트의 대응 관계를 확인합니다. 잘못된 조치를 두 가지 선택하세요.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline 아티팩트",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "프로덕션 아티팩트 추적",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

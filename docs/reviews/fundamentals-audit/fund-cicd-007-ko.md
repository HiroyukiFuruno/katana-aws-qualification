## fund-cicd-007
- locale: ko
- revision: 4
- correct: C
- asset SHA: ddacf8ed31087d49057d2dbc6968003285759b1c8d5d4284f299dd6896457fb2
- question SHA: 3e42c1b33d38a4d8d5b08555096d0d082dcc2c764d10f40fe6f4dafa1a03ea58
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html|https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html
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
- condition-change: 条件変更: artifact形式を変えてもstage間で同一成果物を追跡可能にする。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "아티팩트는 빌드에서 생성되는 패키지나 컨테이너 이미지와 같은 배포 단위입니다.",
      "explanation": "본문에서 설명한 아티팩트의 올바른 정의입니다."
    },
    {
      "id": "B",
      "text": "다이제스트나 버전으로 아티팩트를 식별하면 배포한 아티팩트를 추적할 수 있습니다.",
      "explanation": "버전 또는 다이제스트는 아티팩트를 특정하기 위한 올바른 식별자입니다."
    },
    {
      "id": "C",
      "text": "환경별로 다시 빌드하더라도 소스 커밋이 같으면 테스트 대상과 배포 대상은 항상 동일합니다.",
      "explanation": "이는 잘못된 설명입니다. 다시 빌드하면 테스트한 아티팩트와 프로덕션의 아티팩트가 달라질 수 있습니다."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cicd-007",
  "objectiveId": "cicd-3",
  "prompt": "릴리스 담당자는 검증 환경에서 확인한 컨테이너 이미지를 프로덕션에 배포합니다. 아티팩트에 대한 잘못된 설명을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "artifacts-promotion",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodePipeline 아티팩트",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome-introducing-artifacts.html"
  },
  "title": "아티팩트 추적 방법",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```

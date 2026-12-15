## fundamentals.identity-access.checkpoint.policy-deny.v1
- locale: ko
- revision: 2
- correct: C,D
- asset SHA: 5131d7ed4f89c6269ec44a6656b5b55afc55aa92927ad097756468dee2526e8a
- question SHA: ad9005626b748439591f483c2e646fbcbd67612f17b2c192d00bb6885affee49
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: resource policy/condition/boundaryを追加してもeffective evaluationでexplicit denyを確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.policy-deny.v1",
  "sectionId": "policy-deny",
  "objectiveId": "policy-deny",
  "prompt": "운영 담당자가 IAM 역할을 사용하는 애플리케이션의 AWS API 호출이 거부된 원인을 조사하고 있습니다. 역할에 연결된 정책에서는 해당 호출을 허용합니다. 추가로 확인해야 할 두 가지를 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "C",
      "text": "요청에 적용되는 명시적 거부가 있는지 확인합니다.",
      "explanation": "적용되는 명시적 거부는 Allow보다 우선합니다."
    },
    {
      "id": "D",
      "text": "리소스 기반 정책, 적용 조건 및 권한 경계를 포함하여 최종적으로 허용되는 작업을 확인합니다.",
      "explanation": "여러 제어 지점을 함께 평가합니다."
    },
    {
      "id": "A",
      "text": "Allow가 있으므로 Deny를 무시합니다.",
      "explanation": "명시적 거부는 무시할 수 없습니다."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "IAM 정책 평가 로직",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Allow뿐 아니라 명시적 Deny도 확인",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```

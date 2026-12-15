## fund-iam-108
- locale: ko
- revision: 4
- correct: B,E
- asset SHA: 5131d7ed4f89c6269ec44a6656b5b55afc55aa92927ad097756468dee2526e8a
- question SHA: 8f5e6beca98380d57e1c7d477d9c192551a38e8141b927bd4f43a6b01b976bd9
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: identity policy以外にresource policy/conditionを追加しても、action/resource一致とexplicit denyを評価する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "대상을 확인하지 않고 관리자 권한을 부여한다.",
      "explanation": "원인을 숨기고 과도한 권한을 만듭니다."
    },
    {
      "id": "B",
      "text": "요청한 작업과 리소스가 Allow와 일치하는지 확인한다.",
      "explanation": "대상 불일치를 파악할 수 있습니다."
    },
    {
      "id": "C",
      "text": "S3를 삭제하고 다시 생성한다.",
      "explanation": "거부가 평가된 원인을 확인하지 않습니다."
    },
    {
      "id": "D",
      "text": "인증되었다면 Deny를 무시한다.",
      "explanation": "인증에 성공해도 명시적 거부는 적용됩니다."
    },
    {
      "id": "E",
      "text": "리소스 기반 정책의 명시적 거부와 조건을 확인한다.",
      "explanation": "Allow 외에 적용되는 조건을 확인합니다."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-iam-108",
  "objectiveId": "policy-deny",
  "prompt": "Allow가 있는데도 S3 읽기가 거부되었습니다. 올바른 조사 방법 두 가지를 선택하세요.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "policy-deny",
  "selectionPolarity": "correct",
  "source": {
    "label": "IAM 정책 평가 로직",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "Allow뿐 아니라 명시적 거부도 확인하기",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```

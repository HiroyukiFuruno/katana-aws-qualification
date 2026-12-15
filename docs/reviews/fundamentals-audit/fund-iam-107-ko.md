## fund-iam-107
- locale: ko
- revision: 4
- correct: A,D
- asset SHA: 5131d7ed4f89c6269ec44a6656b5b55afc55aa92927ad097756468dee2526e8a
- question SHA: c5ab5ad651ac4ad0926d1e2cdd375c0dc1d82753850e79e1df643ec7d8dede92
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
- condition-change: 条件変更: boundary/SCP/conditionを追加してもexplicit denyはAllowを上書きし、caller/action/resourceを追跡する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "적용되는 명시적 거부는 Allow보다 우선합니다.",
      "explanation": "명시적 거부가 있는 요청은 거부됩니다."
    },
    {
      "id": "B",
      "text": "Allow 하나를 찾으면 다른 정책은 필요하지 않습니다.",
      "explanation": "Deny, 권한 한도 및 조건도 평가합니다."
    },
    {
      "id": "C",
      "text": "정책은 리소스와 관련이 없습니다.",
      "explanation": "리소스는 허용 대상에 대한 중요한 평가 요소입니다."
    },
    {
      "id": "D",
      "text": "조사할 때 호출자, 수행한 작업 및 대상 리소스를 식별합니다.",
      "explanation": "요청을 확정하면 적용되는 정책을 추적할 수 있습니다."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-iam-107",
  "objectiveId": "policy-deny",
  "prompt": "IAM 정책 평가에 대한 올바른 설명을 두 개 선택하십시오.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "policy-deny",
  "selectionPolarity": "correct",
  "source": {
    "label": "IAM 정책 평가 로직",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "Allow뿐 아니라 명시적 거부도 확인",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```

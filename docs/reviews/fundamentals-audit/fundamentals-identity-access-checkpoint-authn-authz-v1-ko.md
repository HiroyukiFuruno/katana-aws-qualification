## fundamentals.identity-access.checkpoint.authn-authz.v1
- locale: ko
- revision: 2
- correct: C
- asset SHA: 5131d7ed4f89c6269ec44a6656b5b55afc55aa92927ad097756468dee2526e8a
- question SHA: fe2c2d38cbb0b0fbfe78c13e3e252b9d969a8bb1b42b04f71a4309a556548996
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
- condition-change: 条件変更: sign-in成功後の別S3操作でも、caller/action/resourceと適用policyを確認し再認証やDNS変更へ逸らさない。
- locale reading judgement: ko は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.authn-authz.v1",
  "sectionId": "authn-authz",
  "objectiveId": "authn-authz",
  "prompt": "운영 담당자가 AWS에 로그인한 후 특정 S3 작업만 AccessDenied를 반환했습니다. 먼저 확인할 항목을 하나 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "C",
      "text": "호출 주체, 작업, 대상 리소스 및 해당 대상에 적용되는 정책을 확인한다.",
      "explanation": "인증에 성공한 후 작업이 거부되면 권한 부여 문제를 분리하여 확인해야 합니다."
    },
    {
      "id": "A",
      "text": "암호를 여러 번 변경한다.",
      "explanation": "인증 성공 후 거부 원인을 확인하지 않습니다."
    },
    {
      "id": "B",
      "text": "DNS TTL만 줄인다.",
      "explanation": "DNS는 IAM 권한 평가를 변경하지 않습니다."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "IAM 정책 평가 로직",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "인증과 권한 부여는 별개의 문제",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```

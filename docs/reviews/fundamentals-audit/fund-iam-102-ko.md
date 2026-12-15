## fund-iam-102
- locale: ko
- revision: 4
- correct: B
- asset SHA: 5131d7ed4f89c6269ec44a6656b5b55afc55aa92927ad097756468dee2526e8a
- question SHA: 70c41ee6a22cb6dfb95fc8c42420c58e5eca0010e6ebc8e29b55a7511c9706a5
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
- condition-change: 条件変更: GetObjectをPutObject、bucketをprefixへ変えても、caller/action/resourceと適用policyの評価を確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "비밀번호 입력 화면만 조사한다.",
      "explanation": "로그인이 성공했으므로 권한 부여 평가를 확인합니다."
    },
    {
      "id": "B",
      "text": "요청된 작업, 대상 리소스 및 적용되는 정책을 확인합니다.",
      "explanation": "권한 부여에 필요한 작업과 대상을 구체화합니다."
    },
    {
      "id": "C",
      "text": "S3를 EBS로 변경한다.",
      "explanation": "서비스를 변경하는 것은 거부 원인을 파악하는 방법이 아닙니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-iam-102",
  "objectiveId": "authn-authz",
  "prompt": "운영 담당자가 AWS에 로그인할 수 있었지만 대상 S3 버킷에 대한 GetObject는 AccessDenied를 반환합니다. 먼저 확인할 단계를 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "IAM 정책 평가 로직",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "인증과 권한 부여는 별개의 문제",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```

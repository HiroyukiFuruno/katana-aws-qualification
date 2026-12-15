## fundamentals.identity-access.checkpoint.authn-authz.v1
- locale: zh-TW
- revision: 2
- correct: C
- asset SHA: 398742e9280b5532858e72e09ccd9b8ecce17a0a4ef48ad4a9e879ad438e348c
- question SHA: dc02cbbfde2efea2e5675784c8d85da77024b849131093249169da2633cb1abe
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.authn-authz.v1",
  "sectionId": "authn-authz",
  "objectiveId": "authn-authz",
  "prompt": "操作人員登入 AWS 後，只有特定的 S3 操作傳回 AccessDenied。請選出一項首先應確認的內容。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "C",
      "text": "確認呼叫端主體、操作、目標資源，以及套用至這些項目的政策。",
      "explanation": "成功驗證後遭拒絕操作，應從授權方面進行釐清。"
    },
    {
      "id": "A",
      "text": "反覆變更密碼。",
      "explanation": "這沒有調查成功驗證後遭拒絕的原因。"
    },
    {
      "id": "B",
      "text": "只縮短 DNS TTL。",
      "explanation": "DNS 不會改變 IAM 的許可評估。"
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "IAM 政策評估邏輯",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "驗證與授權是不同的問題",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```

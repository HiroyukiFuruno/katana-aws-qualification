## fund-iam-103
- locale: zh-TW
- revision: 4
- correct: A
- asset SHA: 398742e9280b5532858e72e09ccd9b8ecce17a0a4ef48ad4a9e879ad438e348c
- question SHA: 86d69d7e7af6b01d5b4a753133b546031739251076cc4cb90e74b1e4f17b3c2e
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: MFA方式をCLI/sessionへ変えても、MFAは認証強化でありS3許可policyを置き換えない。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "主體驗證會獲得強化，但 S3 操作的許可仍由政策分開管理。",
      "explanation": "MFA 會強化身分驗證，但不會取代授權政策。"
    },
    {
      "id": "B",
      "text": "通過 MFA 後即可讀寫所有儲存貯體。",
      "explanation": "身分驗證成功並不代表擁有所有資源的許可。"
    },
    {
      "id": "C",
      "text": "由於已設定 MFA，因此不再需要以資源為基礎的政策。",
      "explanation": "身分驗證和授權分開管理。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-103",
  "objectiveId": "authn-authz",
  "prompt": "您已將主控台登入設為必須使用 MFA。請選擇一項關於 S3 操作權限的正確說明。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS IAM MFA",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html"
  },
  "title": "身分驗證和授權是兩個不同的問題",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```

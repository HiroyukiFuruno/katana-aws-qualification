## fund-iam-103
- locale: ja
- revision: 4
- correct: A
- asset SHA: 03c84c41b7a67a8d6a649e91ed8384edcea17809600c9c03f733f07814a29830
- question SHA: 42a4dba7880ad451e4efa27ed350988d16519a09f0615d4fdee6f3358b718bb8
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "主体の確認は強化されるが、S3操作の許可はポリシーで別に管理する。",
      "explanation": "MFAは認証を強化し、認可ポリシーを置き換えません。"
    },
    {
      "id": "B",
      "text": "MFAを通れば全バケットを読み書きできる。",
      "explanation": "認証成功は全リソースへの許可を意味しません。"
    },
    {
      "id": "C",
      "text": "MFAを設定したのでリソースベースのポリシーは不要になる。",
      "explanation": "認証と認可は別の管理です。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-103",
  "objectiveId": "authn-authz",
  "prompt": "コンソールログインにMFAを必須にしました。S3操作の権限について正しい説明を1つ選んでください。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS IAM MFA",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html"
  },
  "title": "認証と認可は別の問い",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```

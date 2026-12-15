## fund-iam-103
- locale: ko
- revision: 4
- correct: A
- asset SHA: 5131d7ed4f89c6269ec44a6656b5b55afc55aa92927ad097756468dee2526e8a
- question SHA: c46aebda7b3c8623aa6bd39d448f089cc9e67e20817a5d7eda77a26517ed5087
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "주체 확인은 강화되지만 S3 작업 권한은 정책으로 별도로 관리됩니다.",
      "explanation": "MFA는 인증을 강화하며 권한 부여 정책을 대체하지 않습니다."
    },
    {
      "id": "B",
      "text": "MFA를 통과하면 모든 버킷을 읽고 쓸 수 있습니다.",
      "explanation": "인증에 성공했다고 해서 모든 리소스에 대한 권한이 부여되는 것은 아닙니다."
    },
    {
      "id": "C",
      "text": "MFA를 설정했으므로 리소스 기반 정책은 더 이상 필요하지 않습니다.",
      "explanation": "인증과 권한 부여는 별도로 관리됩니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-103",
  "objectiveId": "authn-authz",
  "prompt": "콘솔 로그인에 MFA를 필수로 설정했습니다. S3 작업 권한에 대한 올바른 설명을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS IAM MFA",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html"
  },
  "title": "인증과 권한 부여는 별개의 문제",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```

## fund-iam-112
- locale: en
- revision: 4
- correct: C,D
- asset SHA: 5494acfbb2b8fc3b2a91d13d51b73aa8114c1772b03692d8766506ae94b9da5f
- question SHA: 9160a267e7907c9db9d196f842b55fb5e29b960142d9d0f08cd8c36cdd4548a8
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 業務を変えても保存主体と監査参照主体を分離し、主体/action/resource別に権限を限定する。
- locale reading judgement: en は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "List the actions performed by each process and the target resources.",
      "explanation": "This provides the basis for the required permissions."
    },
    {
      "id": "B",
      "text": "Separate roles by execution principal.",
      "explanation": "This separates and enables tracking of principals."
    },
    {
      "id": "C",
      "text": "Allow all operations to avoid troubleshooting failures.",
      "explanation": "Excessive permissions broaden the scope of impact."
    },
    {
      "id": "D",
      "text": "Place a long-term key with no expiration in the shared configuration.",
      "explanation": "This creates problems with the impact of a leak and with revocation management."
    },
    {
      "id": "E",
      "text": "Verify actual access, including Deny and conditions.",
      "explanation": "This confirms the effective permissions."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-iam-112",
  "objectiveId": "least-privilege",
  "prompt": "A developer adding purchase processing runs a process that stores order information separately from an audit process that references the order contents. Select two incorrect policies when designing permissions for both.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "least-privilege",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "IAM best practices",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "title": "Least privilege and short-lived credentials",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```

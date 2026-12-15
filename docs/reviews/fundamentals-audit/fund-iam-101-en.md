## fund-iam-101
- locale: en
- revision: 4
- correct: A
- asset SHA: 5494acfbb2b8fc3b2a91d13d51b73aa8114c1772b03692d8766506ae94b9da5f
- question SHA: 2f97f71188c89d65eebd6937747491fb42d832f5989b79f59317c5d4b5e628d0
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 認証主体がrole/applicationでも「誰か」の確認は必要。操作許可や暗号化だけでは認証の代替にならない。
- locale reading judgement: en は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Verify who the principal requesting access is.",
      "explanation": "Authentication verifies the principal."
    },
    {
      "id": "B",
      "text": "Authorize operations on S3 objects.",
      "explanation": "Authorizing an operation is an authorization decision."
    },
    {
      "id": "C",
      "text": "Encrypt data at rest.",
      "explanation": "Encryption is a means of protecting data."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-101",
  "objectiveId": "authn-authz",
  "prompt": "Choose one correct explanation of authentication for a principal requesting an S3 operation.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS IAM User Guide",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html"
  },
  "title": "Authentication and authorization are separate questions",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```

## fundamentals.identity-access.checkpoint.principal-role.v1
- locale: en
- revision: 2
- correct: D
- asset SHA: 5494acfbb2b8fc3b2a91d13d51b73aa8114c1772b03692d8766506ae94b9da5f
- question SHA: b521d6be98f2465b5afa399db6368bea32b1ceb5d7851de431d31851efc5e503
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: batch時間を変えてもtrusted role assumeとtemporary credentials、必要S3操作限定を維持する。
- locale reading judgement: en は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.principal-role.v1",
  "sectionId": "principal-role",
  "objectiveId": "principal-role",
  "prompt": "An operations engineer grants a batch running on AWS permission to write to S3 only during the three hours it is running. Select one way of granting permissions that meets this requirement.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "The batch principal assumes a trusted role and performs only the required S3 operations using temporary credentials.",
      "explanation": "The trust conditions, permissions, and duration can be separated."
    },
    {
      "id": "A",
      "text": "Give every developer permanent administrator keys.",
      "explanation": "These are excessive, long-term shared credentials."
    },
    {
      "id": "B",
      "text": "Make S3 anonymously writable.",
      "explanation": "The principal and target cannot be limited."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "AWS IAM roles",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Principal and role-assumption conditions",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```

## fund-iam-106
- locale: en
- revision: 4
- correct: A
- asset SHA: 5494acfbb2b8fc3b2a91d13d51b73aa8114c1772b03692d8766506ae94b9da5f
- question SHA: fcba1006688c869d16a8fd13a1703b2e43e16eff469387132b82be822142af5b
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: Principalを人からrole/application/AWS serviceへ変えても、principalはアクセス主体を表す。
- locale reading judgement: en は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "A principal exists only for people and not for applications running on EC2.",
      "explanation": "An application is also a principal that sends requests using the role's credentials."
    },
    {
      "id": "B",
      "text": "Identify the operating principal before granting permissions.",
      "explanation": "Design authorization without leaving the principal ambiguous."
    },
    {
      "id": "C",
      "text": "Do not share the same long-term key between people and applications.",
      "explanation": "Separating and tracking principals is necessary."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-106",
  "objectiveId": "principal-role",
  "prompt": "Select one incorrect statement about the principals operating a human console and an application on EC2.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS IAM principals",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html"
  },
  "title": "Principals and role assumption conditions",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```

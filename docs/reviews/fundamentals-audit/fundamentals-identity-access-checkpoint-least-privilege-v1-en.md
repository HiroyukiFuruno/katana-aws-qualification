## fundamentals.identity-access.checkpoint.least-privilege.v1
- locale: en
- revision: 2
- correct: D,A
- asset SHA: 5494acfbb2b8fc3b2a91d13d51b73aa8114c1772b03692d8766506ae94b9da5f
- question SHA: e6efbb48a23f764e49a5780d1adc2034e2a1deee1bda1c11e996722a5885c184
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 入出力prefixやactionを変えてもexecution roleと必要範囲だけを許可し全AWS adminにはしない.
- locale reading judgement: en は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.least-privilege.v1",
  "sectionId": "least-privilege",
  "objectiveId": "least-privilege",
  "prompt": "A developer is restricting the permissions of a Lambda function that reads images from an input prefix in S3 and writes processed results to an output prefix. Choose two appropriate policies.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "D",
      "text": "Allow only the required prefixes and actions",
      "explanation": "Restrict the target resources and operations to the necessary scope."
    },
    {
      "id": "A",
      "text": "Use temporary credentials from the execution role",
      "explanation": "This avoids distributing long-term keys."
    },
    {
      "id": "B",
      "text": "Grant administrative permissions for all AWS services",
      "explanation": "These are excessive permissions beyond the requirements."
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "IAM best practices",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Least Privilege and Short-Lived Credentials",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```

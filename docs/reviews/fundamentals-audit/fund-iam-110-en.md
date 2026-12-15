## fund-iam-110
- locale: en
- revision: 4
- correct: B,D
- asset SHA: 5494acfbb2b8fc3b2a91d13d51b73aa8114c1772b03692d8766506ae94b9da5f
- question SHA: bc7078b4124cee70d1fa5f0ab9f32a6cf0f23714c4c0f66a9fc95c792c5bd939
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
- condition-change: 条件変更: CSVの頻度やprefixを変えても、必要action/resourceへの最小権限と共有長期key回避は維持する。
- locale reading judgement: en は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Specify the required actions and the input and output resources.",
      "explanation": "This translates the requirements into permissions."
    },
    {
      "id": "B",
      "text": "Grant administrator permissions for all resources to verify that it works.",
      "explanation": "This grants more permissions than necessary."
    },
    {
      "id": "C",
      "text": "Assign only the roles required by the job's principal.",
      "explanation": "This separates permissions by principal."
    },
    {
      "id": "D",
      "text": "Share one long-term access key with everyone and every application.",
      "explanation": "The principal cannot be tracked or revoked."
    },
    {
      "id": "E",
      "text": "Review permissions based on actual usage.",
      "explanation": "Unused permissions can be reduced."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-iam-110",
  "objectiveId": "least-privilege",
  "prompt": "An operations administrator configures a CSV ingestion job that runs every day so that it can read files from the input location and write only the processing results. Select two options that are incorrect as a least-privilege design.",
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

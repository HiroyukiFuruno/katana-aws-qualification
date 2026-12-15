## fund-iam-111
- locale: en
- revision: 4
- correct: A,E
- asset SHA: 5494acfbb2b8fc3b2a91d13d51b73aa8114c1772b03692d8766506ae94b9da5f
- question SHA: e7e571e64008098c666be761327176b6b30cf227d4433c0c0571655c12654a64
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
- condition-change: 条件変更: 入出力を画像へ変えても、bucket/prefix・必要操作・temporary roleへ限定し個人keyを共有しない。
- locale reading judgement: en は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Always allow deletion from all buckets.",
      "explanation": "The targets and actions should be limited to what is necessary."
    },
    {
      "id": "B",
      "text": "Identify the S3 buckets and prefixes used for input and output.",
      "explanation": "This limits the target resources."
    },
    {
      "id": "C",
      "text": "Grant the job role only the operations it needs.",
      "explanation": "This follows the principle of least privilege."
    },
    {
      "id": "D",
      "text": "Consider a role that can use temporary credentials.",
      "explanation": "This avoids distributing long-term keys."
    },
    {
      "id": "E",
      "text": "Copy the developer's personal access key into the job configuration.",
      "explanation": "Sharing personal keys undermines tracking and revocation."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-iam-111",
  "objectiveId": "least-privilege",
  "prompt": "A developer allows a CSV ingestion job to read CSV files in the S3 input bucket and write the results to the output bucket, and nothing more. Select two incorrect ways to grant permissions.",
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

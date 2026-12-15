## fund-iam-105
- locale: zh-TW
- revision: 4
- correct: C
- asset SHA: 398742e9280b5532858e72e09ccd9b8ecce17a0a4ef48ad4a9e879ad438e348c
- question SHA: d74a6d8cb4e8580ff64963444059e084c817707c2d2bd2a4d3b06cd5c7dd3046
- source URLs: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- AWS URL: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- display URL: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- display sources: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html=>https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 必要API/resourceを変えてもexecution roleと最小権限を使い、長期access keyをsourceへ埋め込まない。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "將只具備必要 S3 操作權限的角色連結至 EC2。",
      "explanation": "這會將必要的最小權限授予執行主體。"
    },
    {
      "id": "B",
      "text": "應用程式從角色取得並使用暫時憑證。",
      "explanation": "如此即可在不散布長期金鑰的情況下執行 AWS 操作。"
    },
    {
      "id": "C",
      "text": "將長期存取金鑰直接寫入原始碼。",
      "explanation": "由於有外洩和憑證撤銷管理的風險，應避免這種做法。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-iam-105",
  "objectiveId": "principal-role",
  "prompt": "EC2 上的應用程式會將結果寫入 S3 儲存貯體中的特定字首。請選出一種錯誤的權限授予方式。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "EC2 的 IAM 角色",
    "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html"
  },
  "title": "主體與角色擔任條件",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```

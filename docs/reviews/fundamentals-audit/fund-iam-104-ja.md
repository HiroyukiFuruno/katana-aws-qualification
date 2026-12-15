## fund-iam-104
- locale: ja
- revision: 4
- correct: B
- asset SHA: 03c84c41b7a67a8d6a649e91ed8384edcea17809600c9c03f733f07814a29830
- question SHA: c39747825c27f29839d655f3b75a61d7c7c2b3464ac1d1db2ad778ce84195f90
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 主体をEC2/Lambda/人へ変えても、role assume後のtemporary credentialsという境界は同じ。
- locale reading judgement: ja は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "引き受けた主体に権限を与えるIAM identityである。",
      "explanation": "ロールには権限ポリシーを関連付けます。"
    },
    {
      "id": "B",
      "text": "長期パスワードと長期アクセスキーを必ず持つ。",
      "explanation": "ロール引受けでは通常STSの一時認証情報を使います。"
    },
    {
      "id": "C",
      "text": "EC2などのAWSサービスが引き受けられる。",
      "explanation": "サービスを信頼するロールを設定できます。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-iam-104",
  "objectiveId": "principal-role",
  "prompt": "IAMロールの説明として誤っているものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS IAM roles",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html"
  },
  "title": "主体とロール引受け条件",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```

## fund-iam-108
- locale: ja
- revision: 4
- correct: B,E
- asset SHA: 03c84c41b7a67a8d6a649e91ed8384edcea17809600c9c03f733f07814a29830
- question SHA: 102d72de5a781a845d05e36d003b1dd92ac4e9121eadf880e09085d454341618
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: identity policy以外にresource policy/conditionを追加しても、action/resource一致とexplicit denyを評価する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "対象を確認せず管理者権限を付ける。",
      "explanation": "原因を隠し過剰権限を作ります。"
    },
    {
      "id": "B",
      "text": "要求アクションとリソースがAllowに一致するか確認する。",
      "explanation": "対象不一致を切り分けます。"
    },
    {
      "id": "C",
      "text": "S3を削除して作り直す。",
      "explanation": "拒否の評価原因を確認していません。"
    },
    {
      "id": "D",
      "text": "認証済みならDenyを無視する。",
      "explanation": "認証成功でも明示的な拒否は適用されます。"
    },
    {
      "id": "E",
      "text": "リソースベースのポリシーの明示的な拒否と条件を確認する。",
      "explanation": "Allow以外の適用条件を確認します。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-iam-108",
  "objectiveId": "policy-deny",
  "prompt": "AllowがあるのにS3読み取りが拒否されました。正しい調査を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "policy-deny",
  "selectionPolarity": "correct",
  "source": {
    "label": "IAM policy evaluation logic",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "Allowだけでなく明示的な拒否を見る",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```

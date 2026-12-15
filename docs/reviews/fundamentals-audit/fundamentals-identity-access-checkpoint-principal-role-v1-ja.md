## fundamentals.identity-access.checkpoint.principal-role.v1
- locale: ja
- revision: 2
- correct: D
- asset SHA: 03c84c41b7a67a8d6a649e91ed8384edcea17809600c9c03f733f07814a29830
- question SHA: 7754eed5a3318dd17315abad101513753865ef89ab929ee540bfe17191d32425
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.principal-role.v1",
  "sectionId": "principal-role",
  "objectiveId": "principal-role",
  "prompt": "運用担当者は、AWSで実行するバッチに、処理が動く3時間だけS3への書き込みを許可します。この要件に合う権限の与え方を1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "バッチ主体が信頼されたロールを引き受け、一時認証情報で必要なS3操作だけを行う",
      "explanation": "引受け条件、権限、期間を分離できます。"
    },
    {
      "id": "A",
      "text": "全開発者へ無期限の管理者キーを配る",
      "explanation": "過剰で長期の共有認証情報です。"
    },
    {
      "id": "B",
      "text": "S3を匿名書込み公開する",
      "explanation": "主体と対象を限定できません。"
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
  "title": "主体とロール引受け条件",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```

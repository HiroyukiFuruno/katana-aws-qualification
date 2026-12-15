## fund-iam-106
- locale: ja
- revision: 4
- correct: A
- asset SHA: 03c84c41b7a67a8d6a649e91ed8384edcea17809600c9c03f733f07814a29830
- question SHA: 6754debc2c266cc63f298efae266e04f64eadc175e863a320f8d88a1a66271cc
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "プリンシパルは人にだけ存在し、EC2上のアプリには存在しない。",
      "explanation": "アプリもロールの認証情報で要求を送る主体です。"
    },
    {
      "id": "B",
      "text": "操作する主体を特定してから権限を与える。",
      "explanation": "主体を曖昧にせず認可を設計します。"
    },
    {
      "id": "C",
      "text": "人とアプリで同じ長期キーを共有しない。",
      "explanation": "主体の分離と追跡が必要です。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-106",
  "objectiveId": "principal-role",
  "prompt": "人のコンソール操作とEC2アプリの操作主体について、誤っている説明を1つ選んでください。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS IAM principals",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html"
  },
  "title": "主体とロール引受け条件",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```

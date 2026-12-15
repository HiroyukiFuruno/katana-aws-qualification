## fund-iam-101
- locale: zh-TW
- revision: 4
- correct: A
- asset SHA: 398742e9280b5532858e72e09ccd9b8ecce17a0a4ef48ad4a9e879ad438e348c
- question SHA: cbdd345358d3995bb9ca4502323757186ede2d57d962d293db0feb0f1e809623
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 認証主体がrole/applicationでも「誰か」の確認は必要。操作許可や暗号化だけでは認証の代替にならない。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "確認要求存取的主體是誰。",
      "explanation": "身分驗證用於確認主體。"
    },
    {
      "id": "B",
      "text": "允許對 S3 物件執行操作。",
      "explanation": "允許執行操作屬於授權判斷。"
    },
    {
      "id": "C",
      "text": "加密靜態資料。",
      "explanation": "加密是保護資料的一種方式。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-101",
  "objectiveId": "authn-authz",
  "prompt": "請選出一項關於要求 S3 操作之主體的正確身分驗證說明。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS IAM 使用者指南",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html"
  },
  "title": "身分驗證與授權是不同的問題",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```

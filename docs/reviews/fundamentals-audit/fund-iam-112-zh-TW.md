## fund-iam-112
- locale: zh-TW
- revision: 4
- correct: C,D
- asset SHA: 398742e9280b5532858e72e09ccd9b8ecce17a0a4ef48ad4a9e879ad438e348c
- question SHA: a921f27d37656c43cfef9fdccd9aead7799764b877b2fc8f884d37fd5f7e0924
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
- condition-change: 条件変更: 業務を変えても保存主体と監査参照主体を分離し、主体/action/resource別に権限を限定する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "列出處理所執行的動作和目標資源。",
      "explanation": "這會成為必要權限的依據。"
    },
    {
      "id": "B",
      "text": "依執行主體分開角色。",
      "explanation": "這會分離主體並支援追蹤。"
    },
    {
      "id": "C",
      "text": "為了避免故障調查，允許所有操作。",
      "explanation": "過度權限會擴大影響範圍。"
    },
    {
      "id": "D",
      "text": "在共用設定中放置一個沒有期限的長期金鑰。",
      "explanation": "這會造成金鑰洩漏影響和撤銷管理方面的問題。"
    },
    {
      "id": "E",
      "text": "驗證實際存取，包括 Deny 和條件。",
      "explanation": "這可以確認有效權限。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-iam-112",
  "objectiveId": "least-privilege",
  "prompt": "負責新增購買處理的開發人員，分別執行儲存訂單資訊的處理，以及參照訂單內容的稽核處理。在為兩者設計權限時，請選出兩個錯誤的方針。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "least-privilege",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "IAM 最佳實務",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "title": "最小權限與短期憑證",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```

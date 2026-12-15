## fund-iam-108
- locale: zh-TW
- revision: 4
- correct: B,E
- asset SHA: 398742e9280b5532858e72e09ccd9b8ecce17a0a4ef48ad4a9e879ad438e348c
- question SHA: 59d5fd0162f5e1f09fbe8f92d5f15f532543b27332b0367f5ba0654facc87988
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "不確認目標就授予管理員權限。",
      "explanation": "這會掩蓋原因並造成過度授權。"
    },
    {
      "id": "B",
      "text": "確認要求的動作和資源是否符合 Allow。",
      "explanation": "這有助於釐清目標不相符的問題。"
    },
    {
      "id": "C",
      "text": "刪除並重新建立 S3。",
      "explanation": "這沒有調查拒絕的評估原因。"
    },
    {
      "id": "D",
      "text": "只要通過身分驗證就忽略 Deny。",
      "explanation": "即使身分驗證成功，明確拒絕仍然適用。"
    },
    {
      "id": "E",
      "text": "確認以資源為基礎的政策中的明確拒絕及其條件。",
      "explanation": "這會檢查 Allow 以外的適用條件。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-iam-108",
  "objectiveId": "policy-deny",
  "prompt": "即使存在 Allow，S3 讀取仍遭到拒絕。請選擇兩項正確的調查方法。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "policy-deny",
  "selectionPolarity": "correct",
  "source": {
    "label": "IAM 政策評估邏輯",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "不僅要查看 Allow，也要查看明確拒絕",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```

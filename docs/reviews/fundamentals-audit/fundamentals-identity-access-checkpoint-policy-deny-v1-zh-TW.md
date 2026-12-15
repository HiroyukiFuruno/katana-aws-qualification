## fundamentals.identity-access.checkpoint.policy-deny.v1
- locale: zh-TW
- revision: 2
- correct: C,D
- asset SHA: 398742e9280b5532858e72e09ccd9b8ecce17a0a4ef48ad4a9e879ad438e348c
- question SHA: 98caad07e1e7f5f4ada939447a0503518cfce815847a03ef2985c9eec051260e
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: resource policy/condition/boundaryを追加してもeffective evaluationでexplicit denyを確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.policy-deny.v1",
  "sectionId": "policy-deny",
  "objectiveId": "policy-deny",
  "prompt": "營運人員正在調查使用 IAM 角色的應用程式呼叫 AWS API 遭拒絕的原因。附加至該角色的政策允許此呼叫。請選擇另外兩項需要檢查的內容。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "C",
      "text": "檢查要求是否有適用的明確拒絕。",
      "explanation": "適用的明確拒絕優先於 Allow。"
    },
    {
      "id": "D",
      "text": "確認最終獲准的操作，包括以資源為基礎的政策、適用條件和權限界限。",
      "explanation": "需要結合多個控制點進行評估。"
    },
    {
      "id": "A",
      "text": "因為有 Allow，所以忽略 Deny。",
      "explanation": "不能忽略明確拒絕。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "IAM 政策評估邏輯",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "除了 Allow 之外也要檢查明確 Deny",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```

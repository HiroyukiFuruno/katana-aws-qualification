## fund-iam-109
- locale: zh-TW
- revision: 4
- correct: A,C
- asset SHA: 398742e9280b5532858e72e09ccd9b8ecce17a0a4ef48ad4a9e879ad438e348c
- question SHA: 7b10af10c64c8dedf64b6a01e39fa69bcf810004ac5d7023cdc345e94212087f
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
- condition-change: 条件変更: GetObjectをPutObjectへ変えても同一対象のexplicit denyがAllowより優先する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "該 GetObject 操作會遭到拒絕。",
      "explanation": "適用的明確拒絕優先於 Allow。"
    },
    {
      "id": "B",
      "text": "因為存在 Allow，所以一定會成功。",
      "explanation": "不能忽略 Deny。"
    },
    {
      "id": "C",
      "text": "調查產生 Deny 的政策和條件。",
      "explanation": "這有助於確定拒絕的責任方及其範圍。"
    },
    {
      "id": "D",
      "text": "重新進行身分驗證即可消除 Deny。",
      "explanation": "重新進行身分驗證不會改變政策。"
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-iam-109",
  "objectiveId": "policy-deny",
  "prompt": "同一個 S3 目標同時套用 GetObject Allow 和明確拒絕。請選擇兩項正確判斷。",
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

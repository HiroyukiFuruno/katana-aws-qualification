## fundamentals.identity-access.checkpoint.least-privilege.v1
- locale: zh-TW
- revision: 2
- correct: D,A
- asset SHA: 398742e9280b5532858e72e09ccd9b8ecce17a0a4ef48ad4a9e879ad438e348c
- question SHA: c57bfd2701753bc7f978c2aecfdb56c768dc61d8f89c6e73ed84c9b8f3095c6d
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 入出力prefixやactionを変えてもexecution roleと必要範囲だけを許可し全AWS adminにはしない.
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.least-privilege.v1",
  "sectionId": "least-privilege",
  "objectiveId": "least-privilege",
  "prompt": "開發人員正在限制一個 Lambda 函式的權限。該函式會從 S3 的輸入前綴讀取圖片，並將處理結果寫入輸出前綴。請選擇兩項適當的方針。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "D",
      "text": "只允許必要的前綴和動作",
      "explanation": "將目標資源和操作限制在必要範圍內。"
    },
    {
      "id": "A",
      "text": "使用執行角色的臨時憑證",
      "explanation": "這可避免散發長期金鑰。"
    },
    {
      "id": "B",
      "text": "授予所有 AWS 服務的管理權限",
      "explanation": "這是超出需求的過度權限。"
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "IAM 最佳實務",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "最小權限與短期憑證",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```

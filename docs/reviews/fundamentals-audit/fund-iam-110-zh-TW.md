## fund-iam-110
- locale: zh-TW
- revision: 4
- correct: B,D
- asset SHA: 398742e9280b5532858e72e09ccd9b8ecce17a0a4ef48ad4a9e879ad438e348c
- question SHA: f9ccc3a0f962428da26677d78ded1bb87bc44385714b4f29fb6b0ad157acc4cc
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
- condition-change: 条件変更: CSVの頻度やprefixを変えても、必要action/resourceへの最小権限と共有長期key回避は維持する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "具體列出所需的動作以及輸入和輸出資源。",
      "explanation": "將需求落實為權限。"
    },
    {
      "id": "B",
      "text": "為了確認運作情況，授予對所有資源的管理員權限。",
      "explanation": "這超出必要範圍，屬於過度授權。"
    },
    {
      "id": "C",
      "text": "只為工作主體指派必要的角色。",
      "explanation": "依主體分離權限。"
    },
    {
      "id": "D",
      "text": "讓所有人員和所有應用程式共用一個長期存取金鑰。",
      "explanation": "無法追蹤主體，也無法撤銷該金鑰。"
    },
    {
      "id": "E",
      "text": "根據實際使用情況重新檢視權限。",
      "explanation": "可以縮減未使用的權限。"
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-iam-110",
  "objectiveId": "least-privilege",
  "prompt": "營運人員設定一個每天執行的 CSV 匯入工作，使其能夠從輸入位置讀取檔案，且只能寫入處理結果。請選出兩個不符合最小權限設計的選項。",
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

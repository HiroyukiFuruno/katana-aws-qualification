## fund-iam-111
- locale: zh-TW
- revision: 4
- correct: A,E
- asset SHA: 398742e9280b5532858e72e09ccd9b8ecce17a0a4ef48ad4a9e879ad438e348c
- question SHA: b20419eed1853785e0c25fe2f061ed854e42020f5b25fc9bdb8c7f6264e536bb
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
- condition-change: 条件変更: 入出力を画像へ変えても、bucket/prefix・必要操作・temporary roleへ限定し個人keyを共有しない。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "永遠允許刪除所有儲存貯體中的內容。",
      "explanation": "應將目標和動作限制在必要範圍內。"
    },
    {
      "id": "B",
      "text": "識別用於輸入和輸出的 S3 儲存貯體與字首。",
      "explanation": "這會限制目標資源。"
    },
    {
      "id": "C",
      "text": "只授予工作角色所需的操作。",
      "explanation": "這符合最小權限原則。"
    },
    {
      "id": "D",
      "text": "考慮使用可使用臨時憑證的角色。",
      "explanation": "這可避免散布長期金鑰。"
    },
    {
      "id": "E",
      "text": "將開發人員的個人存取金鑰複製到工作設定中。",
      "explanation": "共用個人金鑰會損害追蹤和撤銷能力。"
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-iam-111",
  "objectiveId": "least-privilege",
  "prompt": "開發人員只允許 CSV 匯入工作讀取 S3 輸入儲存貯體中的 CSV，並將結果寫入輸出儲存貯體。請選出兩種錯誤的權限授予方式。",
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

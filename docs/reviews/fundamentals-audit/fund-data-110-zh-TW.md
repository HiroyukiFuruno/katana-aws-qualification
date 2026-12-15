## fund-data-110
- locale: zh-TW
- revision: 3
- correct: B
- asset SHA: d43c1726ffd8d4c9adb6e41ee3c5f1d4306f812e7caf71ea3de3e05f01672b65
- question SHA: bd019598d166c176839238131aae6cd2cc63372cbd2658ca47bcd9e7b775247d
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret用途を変えてもsource codeのtokenを失効・交換しSecrets Managerからruntime取得する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "權杖儲存在 Secrets Manager 中，訂單應用程式透過執行角色取得它。",
      "explanation": "可以將應用程式程式碼與秘密資訊分離，並透過執行角色控制取得範圍。"
    },
    {
      "id": "B",
      "text": "權杖以明文常數記錄在原始碼中，而且已經留在儲存庫的變更歷史中。",
      "explanation": "能夠查看歷史的人可能已經取得權杖。應由發行方使其失效並切換到新權杖；新權杖儲存到 Secrets Manager，應用程式透過執行角色取得。"
    },
    {
      "id": "C",
      "text": "記錄 API 錯誤日誌時，排除記錄權杖本身的欄位。",
      "explanation": "在保留故障處理所需記錄的同時，可以減少權杖從日誌洩漏的路徑。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-110",
  "objectiveId": "secrets",
  "prompt": "營運人員正在檢查使用外部 API 權杖的訂單應用程式。為了安全管理權杖，請選擇一個應優先修正的位置。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Secrets Manager 使用者指南",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "title": "儲存機密資訊",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```

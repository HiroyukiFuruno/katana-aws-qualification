## fundamentals.release-rollback.checkpoint.database-recovery.v1
- locale: zh-TW
- revision: 2
- correct: C,D
- asset SHA: b84c892d09c8a86887ad2cae87803e60c2e567f785df6d328e010b7ebe048faf
- question SHA: a865fd5f9c8a6de84fe4d6ca676ecb70edfeca03222bd6bf7037fbdce5038975
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html|https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html|https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html=>https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS reachability: original source 404; whitepaper supplemental URL reachable; provenance partial
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。 現行resolverの非ja表示先を反映し、testingはLambda testing guide、database recoveryはRDS restore from snapshotの直接事実を補助根拠として確認した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.database-recovery.v1",
  "sectionId": "database-recovery",
  "objectiveId": "release-4",
  "prompt": "在新舊訂單 API 同時執行的狀態下，您要變更用來儲存配送地址的資料欄。請選擇營運人員為確保移轉與復原安全而應採取的兩項措施。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "在舊版本仍在執行期間刪除舊資料欄",
      "explanation": "如果舊版本正在使用該資料欄，處理就會失敗。"
    },
    {
      "id": "B",
      "text": "不記錄資料庫變更",
      "explanation": "發生異常時，需要變更歷程記錄來調查問題並決定如何復原。"
    },
    {
      "id": "C",
      "text": "新增資料欄，並預先測試新舊版本的讀寫操作",
      "explanation": "這可以驗證舊版本和更新版本能否使用同一個資料庫。"
    },
    {
      "id": "D",
      "text": "從備份復原到另一個環境，並嘗試確認訂單資料",
      "explanation": "這可以驗證復原後所需的資料和程序。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "AWS 規範指導：資料庫結構描述變更",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "建立新舊應用程式都能使用的資料結構",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "這可以驗證舊版本和更新版本能否使用同一個資料庫。這可以驗證復原後所需的資料和程序。",
    "concept": "先新增並移轉，等舊版本不再需要後再移除舊結構。"
  }
}
```

## fund-release-012
- locale: zh-TW
- revision: 2
- correct: B,E
- asset SHA: b84c892d09c8a86887ad2cae87803e60c2e567f785df6d328e010b7ebe048faf
- question SHA: dbd23c437527afb3e1f3be391bc3a31d6c695b38322fa51b7c396086e8ae6bc8
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html|https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html=>https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS reachability: original source 404; whitepaper supplemental URL reachable; provenance partial
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "確認舊版本是否能讀取更新版本寫入的資料。",
      "explanation": "這是應用程式切回所需的確認。"
    },
    {
      "id": "B",
      "text": "認為只要套用舊版本，結構描述變更也會自動還原。",
      "explanation": "部署應用程式不會還原資料庫結構。"
    },
    {
      "id": "C",
      "text": "準備還原目標，並確認應用程式可以使用還原後的資料。",
      "explanation": "可以驗證資料與應用程式的組合能夠正常運作。"
    },
    {
      "id": "D",
      "text": "從備份還原時，決定如何處理備份後建立的新預約。",
      "explanation": "還原時間點之後建立的資料可能會遺失。"
    },
    {
      "id": "E",
      "text": "因為備份已成功建立，所以省略還原程序的驗證。",
      "explanation": "僅有備份本身無法確認還原程序與所需時間。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-012",
  "objectiveId": "release-4",
  "prompt": "預約 API 的更新版本也會變更資料結構。營運團隊正在規劃發生故障時應用程式與資料最多可以復原到什麼程度。請選擇兩個錯誤的想法。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS 規範性指導：資料庫結構描述變更",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "title": "區分應用程式復原與資料復原",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```

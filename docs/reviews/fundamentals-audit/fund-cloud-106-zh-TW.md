## fund-cloud-106
- locale: zh-TW
- revision: 3
- correct: C,D
- asset SHA: 3e440681e094e65f4716236866bae2b641be7cefb81041e81378926b5d52e686
- question SHA: 1811cdfe4ecd3f930342bdb3c79f2bc565df984d7ce914b8f614b9d68eb8354b
- source URLs: https://aws.amazon.com/compliance/shared-responsibility-model/
- AWS URL: https://aws.amazon.com/compliance/shared-responsibility-model/
- display URL: https://aws.amazon.com/compliance/shared-responsibility-model/
- display sources: https://aws.amazon.com/compliance/shared-responsibility-model/=>https://aws.amazon.com/compliance/shared-responsibility-model/
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: S3等へ変えても暗号化設定/アクセス権など利用者設定責任は残る。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "客戶負責管理的範圍會依所使用的服務而異。",
      "explanation": "由 AWS 管理的層級與由客戶管理的層級會因服務而異。"
    },
    {
      "id": "B",
      "text": "客戶需要確認誰可以存取儲存在 S3 中的資料。",
      "explanation": "資料權限屬於客戶的責任。"
    },
    {
      "id": "C",
      "text": "如果使用受管理服務，客戶就不再需要進行任何安全設定。",
      "explanation": "客戶仍然負責資料和存取權限。"
    },
    {
      "id": "D",
      "text": "EC2 客體作業系統的更新以及 AWS 設施的進出管理，都由 AWS 負責。",
      "explanation": "EC2 客體作業系統由客戶負責，而實體設施的安全管理由 AWS 負責。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-106",
  "objectiveId": "cloud-2",
  "prompt": "一個團隊使用儲存在 S3 中的資料和執行於 EC2 上的應用程式，正在確認 AWS 與客戶各自的責任範圍。關於責任共用模型，請選出兩項錯誤的說明。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS：責任共用模型",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "使用受管理服務後仍需承擔的責任",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

## fund-cloud-001
- locale: zh-TW
- revision: 4
- correct: B
- asset SHA: 3e440681e094e65f4716236866bae2b641be7cefb81041e81378926b5d52e686
- question SHA: beb4aedc250097bda67ee3fcb08d278f3312ddf859393b26f0315c9e3f9ca9f9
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
- condition-change: 条件変更: managed serviceを変えても、AWS側の基盤責任と利用者側の設定/データ責任の境界を確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "由使用者設置的數據公開範圍。",
      "explanation": "數據公開範圍由使用者設置。"
    },
    {
      "id": "B",
      "text": "AWS 設施的物理安全管理。",
      "explanation": "這是 AWS 管理的物理基础設施的責任。"
    },
    {
      "id": "C",
      "text": "使用者安装的 EC2 客戶機操作係統更新。",
      "explanation": "EC2 客戶機操作係統由使用者管理。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-001",
  "objectiveId": "cloud-2",
  "prompt": "在 EC2 上運行自有业務應用的团队正在确認故障處理和維護的負責人。请在与 AWS 的責任分擔中選擇由 AWS 負責的一項。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS：責任共用模型",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "責任共用",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

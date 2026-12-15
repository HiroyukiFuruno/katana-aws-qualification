## fund-cloud-105
- locale: zh-TW
- revision: 3
- correct: C
- asset SHA: 3e440681e094e65f4716236866bae2b641be7cefb81041e81378926b5d52e686
- question SHA: 00a94cdf59f127b30b093c185b6280b3f6efa9a5a0dd746513201bd6d66e4687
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
- condition-change: 条件変更: EC2から別計算サービスへ変えても、OS等の管理範囲はサービスに応じて再確認し、全責任移転とはしない。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "由使用者製定更新計划並确認運行情況。",
      "explanation": "客戶機操作係統属于使用者管理的對象。"
    },
    {
      "id": "B",
      "text": "物理設施的安全措施与客戶機操作係統更新属于不同的負責層次。",
      "explanation": "物理基础由 AWS 負責，客戶機操作係統由使用者負責。"
    },
    {
      "id": "C",
      "text": "因為 EC2 在 AWS 上運行，所以客戶機操作係統更新也可以交给 AWS。",
      "explanation": "使用 EC2 的组织負責計划並應用客戶機操作係統的安全更新。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cloud-105",
  "objectiveId": "cloud-2",
  "prompt": "业務應用運維人員判断自己管理的 EC2 客戶機操作係統需要安全更新。请根據与 AWS 的責任分擔，選擇一項在推进更新時錯誤的判断。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS：責任共用模型",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "EC2 作業系統更新",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

## fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1
- locale: zh-TW
- revision: 3
- correct: B
- asset SHA: 3e440681e094e65f4716236866bae2b641be7cefb81041e81378926b5d52e686
- question SHA: d463792ad26af05cc857d43c946904253796a038031adc15ec9e9dbe4628d301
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: EC2/S3等サービスを変えても、AWS基盤と利用者設定・データの責任分担はサービスモデルに応じて確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1",
  "sectionId": "shared-responsibility",
  "objectiveId": "cloud-2",
  "prompt": "內部應用運維人員發現自己安装在 EC2 上的應用依赖庫存在漏洞。请结合与 AWS 的責任分擔，選擇一种適當的運維人員行動。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "由本公司製定庫更新計划，並在更新后确認應用運行情況。",
      "explanation": "EC2 使用者安装的應用及其依赖庫由使用者負責更新。"
    },
    {
      "id": "A",
      "text": "等待 AWS 更新應用的依赖庫。",
      "explanation": "依赖庫的維護責任不會自動转移给 AWS。"
    },
    {
      "id": "C",
      "text": "因為是共同責任，所以不确定更新負責人。",
      "explanation": "共同責任並不意味着可以让負責人不明确。"
    },
    {
      "id": "D",
      "text": "请求物理數據中心為應用打补丁。",
      "explanation": "物理設施保護与 EC2 上應用的更新属于不同層次。"
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS：責任共用模型",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "AWS 負責的範圍與您必須保護的範圍",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```

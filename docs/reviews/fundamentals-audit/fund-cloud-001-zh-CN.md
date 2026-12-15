## fund-cloud-001
- locale: zh-CN
- revision: 4
- correct: B
- asset SHA: 7dd68a6e878de6bb30eb344bd0e186c85c393e8e0a3fe1d07ae43960a44b042f
- question SHA: 6ca65ca97760f4a88355ee18b924297873cd6a98a677ba72864c2c687bc6052b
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "由使用者设置的数据公开范围。",
      "explanation": "数据公开范围由使用者设置。"
    },
    {
      "id": "B",
      "text": "AWS 设施的物理安全管理。",
      "explanation": "这是 AWS 管理的物理基础设施的责任。"
    },
    {
      "id": "C",
      "text": "使用者安装的 EC2 客户机操作系统更新。",
      "explanation": "EC2 客户机操作系统由使用者管理。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-001",
  "objectiveId": "cloud-2",
  "prompt": "在 EC2 上运行自有业务应用的团队正在确认故障处理和维护的负责人。请在与 AWS 的责任分担中选择由 AWS 负责的一项。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS：责任共担模型",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "责任共担",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

## fund-cloud-106
- locale: zh-CN
- revision: 3
- correct: C,D
- asset SHA: 7dd68a6e878de6bb30eb344bd0e186c85c393e8e0a3fe1d07ae43960a44b042f
- question SHA: 8ff39d2c28756c7b98bfbb0a8871a09a6fa3e153a5ba1d6ea5d9a4c34563cde7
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "客户负责管理的范围会因所使用的服务而异。",
      "explanation": "AWS 管理的层和客户管理的层因服务而异。"
    },
    {
      "id": "B",
      "text": "客户需要确认谁可以访问存储在 S3 中的数据。",
      "explanation": "数据权限属于客户的责任。"
    },
    {
      "id": "C",
      "text": "如果使用托管服务，客户就不再需要进行任何安全配置。",
      "explanation": "客户仍然负责数据和访问权限。"
    },
    {
      "id": "D",
      "text": "EC2 客户机操作系统的更新以及 AWS 设施的出入管理都由 AWS 负责。",
      "explanation": "EC2 客户机操作系统由客户负责，而物理设施的安全管理由 AWS 负责。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-106",
  "objectiveId": "cloud-2",
  "prompt": "一个团队使用存储在 S3 中的数据和运行在 EC2 上的应用程序，正在确认 AWS 与客户各自的责任范围。关于责任共担模型，请选择两项错误的说明。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS：责任共担模型",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "使用托管服务后仍需承担的责任",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

## fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1
- locale: zh-CN
- revision: 3
- correct: B
- asset SHA: 7dd68a6e878de6bb30eb344bd0e186c85c393e8e0a3fe1d07ae43960a44b042f
- question SHA: f85aeec4d8302563211b44bacfc6df777cdb0518c252b19fd2b77d3b1377e14b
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1",
  "sectionId": "shared-responsibility",
  "objectiveId": "cloud-2",
  "prompt": "内部应用运维人员发现自己安装在 EC2 上的应用依赖库存在漏洞。请结合与 AWS 的责任分担，选择一种适当的运维人员行动。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "由本公司制定库更新计划，并在更新后确认应用运行情况。",
      "explanation": "EC2 使用者安装的应用及其依赖库由使用者负责更新。"
    },
    {
      "id": "A",
      "text": "等待 AWS 更新应用的依赖库。",
      "explanation": "依赖库的维护责任不会自动转移给 AWS。"
    },
    {
      "id": "C",
      "text": "因为是共同责任，所以不确定更新负责人。",
      "explanation": "共同责任并不意味着可以让负责人不明确。"
    },
    {
      "id": "D",
      "text": "请求物理数据中心为应用打补丁。",
      "explanation": "物理设施保护与 EC2 上应用的更新属于不同层次。"
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS：责任共担模型",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "AWS 负责的范围与您需要保护的范围",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```

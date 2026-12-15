## fund-cloud-105
- locale: zh-CN
- revision: 3
- correct: C
- asset SHA: 7dd68a6e878de6bb30eb344bd0e186c85c393e8e0a3fe1d07ae43960a44b042f
- question SHA: 6ba5375b8c053882f98cfeab46a6463abc24bbd0710fb5709f8102a299e85841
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "由使用者制定更新计划并确认运行情况。",
      "explanation": "客户机操作系统属于使用者管理的对象。"
    },
    {
      "id": "B",
      "text": "物理设施的安全措施与客户机操作系统更新属于不同的负责层次。",
      "explanation": "物理基础由 AWS 负责，客户机操作系统由使用者负责。"
    },
    {
      "id": "C",
      "text": "因为 EC2 在 AWS 上运行，所以客户机操作系统更新也可以交给 AWS。",
      "explanation": "使用 EC2 的组织负责计划并应用客户机操作系统的安全更新。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cloud-105",
  "objectiveId": "cloud-2",
  "prompt": "业务应用运维人员判断自己管理的 EC2 客户机操作系统需要安全更新。请根据与 AWS 的责任分担，选择一项在推进更新时错误的判断。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS：责任共担模型",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "EC2 操作系统更新",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

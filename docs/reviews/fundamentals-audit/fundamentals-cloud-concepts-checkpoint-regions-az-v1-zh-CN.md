## fundamentals.cloud-concepts.checkpoint.regions-az.v1
- locale: zh-CN
- revision: 3
- correct: C
- asset SHA: 7dd68a6e878de6bb30eb344bd0e186c85c393e8e0a3fe1d07ae43960a44b042f
- question SHA: 2978a971b879ebcc2bbf2b459539785bdd85e1862210bb6ca4fb6f4b77b04b15
- source URLs: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- AWS URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display sources: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html=>https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: Region障害対策なら複数Regionも検討し、AZ冗長化だけで全障害範囲を覆えるとはしない。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.regions-az.v1",
  "sectionId": "regions-az",
  "objectiveId": "cloud-3",
  "prompt": "订单网站运维人员重新考虑部署方式，希望即使同一可用区（AZ）中的 EC2 全部停止，其他位置仍有用于处理的 EC2。请选择一种能将 EC2 与该 AZ 的故障范围分离的配置。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "C",
      "text": "在同一 Region 的另一个 AZ 中部署能够执行相同处理的 EC2。",
      "explanation": "将处理目标放在另一个 AZ，可以应对一个 AZ 停止导致所有处理用 EC2 丢失的情况。要持续运行订单网站，还需确认通信路径、依赖项和剩余处理能力。"
    },
    {
      "id": "A",
      "text": "在同一 AZ 中再增加实例。",
      "explanation": "即使增加数量，同一 AZ 的共同故障范围仍然存在。"
    },
    {
      "id": "B",
      "text": "增大同一实例的 CPU。",
      "explanation": "容量变更不能将实例与 AZ 故障分离。"
    },
    {
      "id": "D",
      "text": "保持 EC2 部署不变，只更改管理界面显示的名称。",
      "explanation": "更改管理名称不会改变 EC2 所在的 AZ。"
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS：区域和可用区",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "使用 Region 和 AZ 分隔故障范围",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```

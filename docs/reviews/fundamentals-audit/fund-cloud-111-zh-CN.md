## fund-cloud-111
- locale: zh-CN
- revision: 4
- correct: A,B
- asset SHA: 7dd68a6e878de6bb30eb344bd0e186c85c393e8e0a3fe1d07ae43960a44b042f
- question SHA: a80ed61579711d25b4f285d831f8f4c3fc5289e59c336c24f95f3806570a6f7e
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: data locality/法規制を変えてもRegion選定とAZ冗長化を別の要件として評価する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "方案 A 中 AZ A 的三台都将无法处理。",
      "explanation": "三台都部署在已停止的 AZ A 中。"
    },
    {
      "id": "B",
      "text": "方案 B 中 AZ B 的一台会保留；应确认剩余一台能否处理所需的订单量。",
      "explanation": "仅知道剩余数量，无法判断是否满足订单接收所需的处理能力。"
    },
    {
      "id": "C",
      "text": "方案 A 的台数较多，所以至少会保留一台。",
      "explanation": "同一 AZ 停止时三台都会受到影响。"
    },
    {
      "id": "D",
      "text": "方案 B 保留一台，所以无需确认所需处理量。",
      "explanation": "仅保留一台并不能保证处理能力。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-111",
  "objectiveId": "cloud-4",
  "prompt": "订单接收运维人员比较两种部署：方案 A 在 AZ A 放置三台执行相同处理且性能相同的 EC2，方案 B 在 AZ A 和 AZ B 各放置一台。AZ A 整体停止而 AZ B 正常时，请选择两项关于停止后剩余计算资源及继续接收订单所需确认的正确说明。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS：区域和可用区",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "实例数量与部署位置的比较",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

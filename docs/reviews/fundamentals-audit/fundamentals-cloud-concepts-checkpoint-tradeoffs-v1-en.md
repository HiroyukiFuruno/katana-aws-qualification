## fundamentals.cloud-concepts.checkpoint.tradeoffs.v1
- locale: en
- revision: 3
- correct: A,B
- asset SHA: 9d118a19d75f26382c9f4f2d5695ee8087b679f6be381f91aab4dee378001269
- question SHA: 33c90c17bf33f6bc1ad8de740f8931224c0f8c9f02d9e9ab725b209ebe36cac4
- source URLs: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/
- AWS URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display sources: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html=>https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/=>https://aws.amazon.com/jp/ec2/pricing/on-demand/
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: RTO/RPOやコスト制約を変えても、単一AZ依存を避け、要件に応じて冗長化と運用コストを比較する.
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.tradeoffs.v1",
  "sectionId": "tradeoffs",
  "objectiveId": "cloud-4",
  "prompt": "An order-aggregation operations team continues its normal daily aggregation and prepares for the workload to increase for one hour at month-end. Normal aggregation must continue even if one Availability Zone (AZ) stops. Choose two things to consider first when comparing configurations that balance cost and continuity.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "Compare options that temporarily increase computing capacity for the high-load period at month-end.",
      "explanation": "Increasing capacity for the workload and time period that grow avoids running excess capacity during normal periods."
    },
    {
      "id": "B",
      "text": "Compare the cost of deploying across multiple AZs with whether the normal workload can be handled after one AZ stops.",
      "explanation": "Even with multiple AZs, verify that the capacity in the remaining AZs can continue the normal aggregation."
    },
    {
      "id": "C",
      "text": "Ignore the availability requirement and choose the least expensive single AZ.",
      "explanation": "Ignoring the requirement in favor of cost alone cannot satisfy the required continuity."
    },
    {
      "id": "D",
      "text": "Fix the maximum capacity regardless of the high-load period.",
      "explanation": "Fixing capacity at the peak does not allow the trade-off between workload and cost to be evaluated."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "AWS: Regions and Availability Zones",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Compare load, failures, and costs separately",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```

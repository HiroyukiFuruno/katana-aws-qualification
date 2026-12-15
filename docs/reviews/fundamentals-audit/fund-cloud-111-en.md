## fund-cloud-111
- locale: en
- revision: 4
- correct: A,B
- asset SHA: 9d118a19d75f26382c9f4f2d5695ee8087b679f6be381f91aab4dee378001269
- question SHA: a6d25798e5de2ca3d00f1326ac8ea53e9f6837a49d6eb35ad4233d446d35452d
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "In plan A, all three instances in AZ A can no longer process requests.",
      "explanation": "All three instances are placed in the stopped AZ A."
    },
    {
      "id": "B",
      "text": "In plan B, the one instance in AZ B remains. Verify whether that one remaining instance can handle the required order volume.",
      "explanation": "The number of remaining instances alone is not enough to determine whether the required order-processing capacity is met."
    },
    {
      "id": "C",
      "text": "Plan A has more instances, so at least one instance remains.",
      "explanation": "When the same AZ stops, all three instances are affected."
    },
    {
      "id": "D",
      "text": "Plan B has one remaining instance, so checking the required workload is unnecessary.",
      "explanation": "One remaining instance alone does not guarantee sufficient processing capacity."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-111",
  "objectiveId": "cloud-4",
  "prompt": "An order-receiving operator places EC2 instances with the same performance and processing role in three instances in AZ A in plan A, and one instance each in AZ A and AZ B in plan B. AZ A stops while AZ B remains healthy. Choose two correct statements about the compute resources remaining immediately after the stop and the checks needed to continue accepting orders.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Regions and Availability Zones",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Comparing instance count and placement",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

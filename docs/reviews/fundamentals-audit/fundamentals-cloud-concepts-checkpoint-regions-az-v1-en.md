## fundamentals.cloud-concepts.checkpoint.regions-az.v1
- locale: en
- revision: 3
- correct: C
- asset SHA: 9d118a19d75f26382c9f4f2d5695ee8087b679f6be381f91aab4dee378001269
- question SHA: 2e91f7f7e0707445339f6266350a0230de74670d84e912833ba0d67c2fbcca3e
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.regions-az.v1",
  "sectionId": "regions-az",
  "objectiveId": "cloud-3",
  "prompt": "An order-site operator is revising the placement so that, even if all EC2 instances in the same Availability Zone (AZ) stop, processing EC2 instances remain in another location. Choose one configuration that separates the EC2 instances from this AZ failure boundary.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "C",
      "text": "Place EC2 instances capable of performing the same processing in another AZ in the same Region.",
      "explanation": "Placing processing targets in another AZ helps protect against losing all processing EC2 instances when one AZ stops. To keep the order site running, also verify the communication paths, dependencies, and the capacity that remains."
    },
    {
      "id": "A",
      "text": "Add more instances in the same AZ.",
      "explanation": "Adding instances does not remove the shared failure boundary of the same AZ."
    },
    {
      "id": "B",
      "text": "Increase the CPU size of the same instance.",
      "explanation": "Changing capacity does not separate instances from an AZ failure."
    },
    {
      "id": "D",
      "text": "Leave the EC2 placement unchanged and change the names shown in the management console.",
      "explanation": "Changing management names does not change the AZ where the EC2 instances are placed."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS: Regions and Availability Zones",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Separate failure domains with Regions and AZs",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```

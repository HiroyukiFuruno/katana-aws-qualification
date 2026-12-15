## fund-cloud-108
- locale: en
- revision: 3
- correct: A,B
- asset SHA: 9d118a19d75f26382c9f4f2d5695ee8087b679f6be381f91aab4dee378001269
- question SHA: 0c3c5f90a0a06d05fd14dc3657e40ff0cdc9af6d57a5262cbd5fc1eebf122396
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
- condition-change: 条件変更: AZ数を変えても高可用性設計は複数AZ配置と依存サービスの分散を確認する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "The other server may provide protection against a failure of one server.",
      "explanation": "For a single-server failure, another server in the same AZ may remain available."
    },
    {
      "id": "B",
      "text": "If the entire AZ fails, both instances may be affected.",
      "explanation": "Both instances share the common failure boundary of the same AZ."
    },
    {
      "id": "C",
      "text": "Having two instances always eliminates the effect of an AZ failure.",
      "explanation": "Increasing the number of instances does not remove the AZ-wide failure boundary."
    },
    {
      "id": "D",
      "text": "Adding an AZ automatically replicates data to another Region.",
      "explanation": "Distributing resources across AZs and replicating data between Regions are separate configurations."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-108",
  "objectiveId": "cloud-3",
  "prompt": "An order-site operator places two EC2 instances with the same role in the same Availability Zone (AZ). Choose two correct statements comparing a failure of one EC2 instance with a failure of the entire AZ.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Regions and Availability Zones",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Common Failure Scope",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

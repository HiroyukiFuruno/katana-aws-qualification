## fund-cloud-109
- locale: en
- revision: 3
- correct: C,D
- asset SHA: 9d118a19d75f26382c9f4f2d5695ee8087b679f6be381f91aab4dee378001269
- question SHA: 0b13c4c0b60bfd36693040cd3bb914deab1245e739a4c99b6ed0fd9b914c62fe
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
- condition-change: 条件変更: 障害範囲をAZからRegionへ変えても、AZ冗長化だけではRegion障害を解決しない。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Verify whether communications can be switched to the processing destination remaining in AZ-b after AZ-a goes down.",
      "explanation": "It is not enough to leave the processing destination running; a communication path that can reach the processing destination in AZ-b after AZ-a goes down is required."
    },
    {
      "id": "B",
      "text": "Even after AZ-a goes down, verify whether the remaining processing destination can reach the required data store.",
      "explanation": "If the dependent data store is unavailable, processing cannot continue."
    },
    {
      "id": "C",
      "text": "Because the processing was divided between two AZs, do not verify the processing capacity of the resources remaining in AZ-b.",
      "explanation": "Even if resources remain in AZ-b, you must verify that they can handle the required processing volume."
    },
    {
      "id": "D",
      "text": "Because the processing was divided across multiple AZs, data replication to another Region has also been completed.",
      "explanation": "Deploying resources across multiple AZs does not mean that data replication to another Region has been completed."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-109",
  "objectiveId": "cloud-3",
  "prompt": "The operations team is verifying whether the service can continue after AZ-a goes down, following the distribution of order processing across AZ-a and AZ-b. Select two incorrect judgments.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Regions and Availability Zones",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Verification After Distribution",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

## fund-cloud-112
- locale: en
- revision: 4
- correct: B,C
- asset SHA: 9d118a19d75f26382c9f4f2d5695ee8087b679f6be381f91aab4dee378001269
- question SHA: fc1a08a6f0cc295b811204b330ee4716039c749ecf5090f9074c2a7c2f7f8912
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html=>https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: workloadを変えても、障害検知・復旧・複数AZの設計を信頼性柱の観点で比較する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Consider the capacity response to the order surge separately from the availability response to an AZ-a failure.",
      "explanation": "Capacity and failure boundaries are different objectives."
    },
    {
      "id": "B",
      "text": "If computing capacity is increased, placing all compute resources in AZ-a still allows order acceptance to continue while AZ-a is stopped.",
      "explanation": "Increasing compute resources in the same AZ leaves no usable compute resources while that AZ is stopped."
    },
    {
      "id": "C",
      "text": "Once resources are deployed across multiple AZs, there is no need to consider the additional operational burden or cost.",
      "explanation": "The additional resources, operational burden, and cost of using multiple AZs must also be compared."
    },
    {
      "id": "D",
      "text": "For each configuration, verify both the risk of insufficient capacity and the conditions required to accept orders when AZ-a stops.",
      "explanation": "Evaluating an order surge and an AZ failure separately allows comparison of how long each configuration can continue accepting orders."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cloud-112",
  "objectiveId": "cloud-4",
  "prompt": "An operations team is considering a configuration that handles a surge of orders during a sale and continues accepting orders even if AZ-a stops. Choose two incorrect statements about judging this requirement.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Reliability Pillar",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "Distinguishing Load from Failures",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

## fund-cloud-109
- locale: zh-CN
- revision: 3
- correct: C,D
- asset SHA: 7dd68a6e878de6bb30eb344bd0e186c85c393e8e0a3fe1d07ae43960a44b042f
- question SHA: 4de61b5576c8dabeaf3f330813aaa50fa5fa59010a0018b675d88ce9f27c2374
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "确认 AZ-a 停止后，是否可以将通信切换到 AZ-b 中剩余的处理目标。",
      "explanation": "不仅要保留处理目标，还需要确认 AZ-a 停止后存在能够到达 AZ-b 中处理目标的通信路径。"
    },
    {
      "id": "B",
      "text": "即使 AZ-a 停止，也要确认剩余的处理目标是否能够访问所需的数据存储。",
      "explanation": "如果无法使用依赖的数据存储，就无法继续处理。"
    },
    {
      "id": "C",
      "text": "由于处理已分散到两个 AZ，因此不确认 AZ-b 中剩余资源的处理能力。",
      "explanation": "即使 AZ-b 中仍有资源，也必须验证其是否能够处理所需的处理量。"
    },
    {
      "id": "D",
      "text": "由于处理已分散到多个 AZ，因此向其他 Region 的数据复制也已完成。",
      "explanation": "将资源部署到多个 AZ 并不意味着已完成向其他 Region 的数据复制。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-109",
  "objectiveId": "cloud-3",
  "prompt": "运维团队将在订单处理分散到 AZ-a 和 AZ-b 后，确认即使 AZ-a 停止，服务是否仍能继续。请选择两项错误的判断。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS：区域和可用区",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "分散后的确认",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

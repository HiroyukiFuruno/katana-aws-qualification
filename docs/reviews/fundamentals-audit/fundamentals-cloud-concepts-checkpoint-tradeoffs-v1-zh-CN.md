## fundamentals.cloud-concepts.checkpoint.tradeoffs.v1
- locale: zh-CN
- revision: 3
- correct: A,B
- asset SHA: 7dd68a6e878de6bb30eb344bd0e186c85c393e8e0a3fe1d07ae43960a44b042f
- question SHA: c876a36a20a5da85a39bb3001eb6c7eb9ba02a937d058bf49a11524a64bc804b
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.tradeoffs.v1",
  "sectionId": "tradeoffs",
  "objectiveId": "cloud-4",
  "prompt": "订单汇总运维团队每天继续执行常规汇总，同时应对月末 1 小时内处理量增加的情况。即使一个可用区（AZ）停止，也必须继续进行常规汇总。为比较兼顾成本和连续性的配置，请选择应首先考虑的两项。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "比较针对月末高负载时段临时增加计算容量的方案。",
      "explanation": "按增加的处理量和时段增加容量，可以避免平时运行多余容量。"
    },
    {
      "id": "B",
      "text": "比较部署到多个 AZ 的成本，以及一个 AZ 停止后是否还能处理常规处理量。",
      "explanation": "即使部署到多个 AZ，也要确认剩余 AZ 的容量能否继续进行常规汇总。"
    },
    {
      "id": "C",
      "text": "忽略可用性要求，选择最便宜的单一 AZ。",
      "explanation": "只看成本而忽略要求，无法满足必要的连续性。"
    },
    {
      "id": "D",
      "text": "不考虑高负载时段，固定使用最大容量。",
      "explanation": "固定为峰值容量无法评估负载与成本之间的权衡。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "AWS：区域和可用区",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "分别比较负载、故障和成本",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```

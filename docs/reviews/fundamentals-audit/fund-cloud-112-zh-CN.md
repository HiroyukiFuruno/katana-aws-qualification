## fund-cloud-112
- locale: zh-CN
- revision: 4
- correct: B,C
- asset SHA: 7dd68a6e878de6bb30eb344bd0e186c85c393e8e0a3fe1d07ae43960a44b042f
- question SHA: 2ace89930866998f0f67c04c0028bd35a90baafe4d859b1c23c16609b63dffae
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "分别考虑应对订单集中的容量措施和应对 AZ-a 停止的可用性措施。",
      "explanation": "容量和故障范围是不同的目的。"
    },
    {
      "id": "B",
      "text": "只要增加计算能力，即使把所有计算资源放在 AZ-a，也能在 AZ-a 停止期间继续接收订单。",
      "explanation": "即使增加同一 AZ 的计算资源，AZ-a 停止期间也没有可用的计算资源。"
    },
    {
      "id": "C",
      "text": "部署到多个 AZ 后，无需考虑增加的运维负担或费用。",
      "explanation": "还必须比较部署到多个 AZ 后增加的资源、运维负担和费用。"
    },
    {
      "id": "D",
      "text": "按配置确认容量不足风险，以及 AZ-a 停止时仍能接收订单的条件。",
      "explanation": "分别评估负载集中和 AZ 停止，可以比较各配置能持续接收订单的程度。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cloud-112",
  "objectiveId": "cloud-4",
  "prompt": "运营团队正在研究一种配置，用于应对促销期间订单集中，并在 AZ-a 停止时继续接收订单。请选择两项关于此要求的错误说明。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS：可靠性支柱",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "区分负载与故障",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

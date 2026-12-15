## fund-cloud-110
- locale: zh-CN
- revision: 3
- correct: A
- asset SHA: 7dd68a6e878de6bb30eb344bd0e186c85c393e8e0a3fe1d07ae43960a44b042f
- question SHA: 3984e42405106e9f8a4f3b0e1f9a1d6630aed4bba6a4c108039e61237f2a0434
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
- condition-change: 条件変更: 信頼性目標を変えても、failure recovery設計と可用性/運用手順を明示する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "如果订单网站停止运行，哪些用户和业务会受到多大程度的影响，以及最多可以容忍停止运行多少分钟或多少小时？",
      "explanation": "业务影响和可接受的停止时间将成为业务连续性的要求。"
    },
    {
      "id": "B",
      "text": "无论目标是什么，是否都应将计算资源的数量增加到最大？",
      "explanation": "仅凭资源数量无法判断所需的处理能力或故障范围。"
    },
    {
      "id": "C",
      "text": "既然使用云服务，是否就不确认停止运行造成的业务影响和可接受的停止时间？",
      "explanation": "即使使用云服务，也必须确认业务影响和可接受的停止时间。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cloud-110",
  "objectiveId": "cloud-4",
  "prompt": "运营团队正在重新审视系统架构，以应对订单网站停止运行的情况。在比较候选方案之前，请选择一个应向业务方确认的问题。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS：可靠性支柱",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "可用性判断",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

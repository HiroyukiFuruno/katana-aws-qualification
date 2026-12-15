## fund-cloud-110
- locale: en
- revision: 3
- correct: A
- asset SHA: 9d118a19d75f26382c9f4f2d5695ee8087b679f6be381f91aab4dee378001269
- question SHA: d5db358f098051c9aaa30d5282cc6386cf7ab0a25eee36638ada5601f99393a9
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "If the order site goes down, which users and business operations will be affected, to what extent, and how many minutes or hours of downtime can be tolerated?",
      "explanation": "The business impact and the acceptable downtime become requirements for continuity."
    },
    {
      "id": "B",
      "text": "Regardless of the objective, should the number of compute resources be maximized?",
      "explanation": "The number of resources alone does not indicate the required processing capacity or the scope of a failure."
    },
    {
      "id": "C",
      "text": "Because the cloud is being used, should the business impact of downtime and the acceptable downtime be left unconfirmed?",
      "explanation": "Even in the cloud, the business impact and acceptable downtime must be confirmed."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cloud-110",
  "objectiveId": "cloud-4",
  "prompt": "The operations team is reviewing the system architecture in preparation for an outage of the order site. Before comparing the options, select one question that should be asked of the business team.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Reliability Pillar",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "Availability Assessment",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

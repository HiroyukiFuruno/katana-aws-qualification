## fund-cloud-110
- locale: ja
- revision: 3
- correct: A
- asset SHA: 066d46e8e0ab1d5a32afdd0ccf354a67ba3623835415ec9c23c65d43d9301688
- question SHA: fd68f192249d7aa1a5c50687e58348f92a4a3c3a33fb1486c79e52c654f68cb6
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "注文サイトが停止すると、どの利用者・業務にどの程度の影響があり、何分または何時間まで停止を許容できるか。",
      "explanation": "業務への影響と許容できる停止時間が、継続性の要件になります。"
    },
    {
      "id": "B",
      "text": "目的に関係なく、計算資源の台数を最大にするか。",
      "explanation": "台数だけでは、必要な処理能力や障害範囲を判断できません。"
    },
    {
      "id": "C",
      "text": "クラウドを利用するので、停止による業務影響や許容時間を確認しない。",
      "explanation": "クラウドでも、業務影響と許容できる停止時間の確認が必要です。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cloud-110",
  "objectiveId": "cloud-4",
  "prompt": "運用チームは、注文サイトが停止した場合に備えてシステム構成を見直します。候補を比較する前に、事業側へ確認すべき問いを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Reliability Pillar",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "可用性の判断",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

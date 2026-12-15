## fund-cloud-112
- locale: zh-TW
- revision: 4
- correct: B,C
- asset SHA: 3e440681e094e65f4716236866bae2b641be7cefb81041e81378926b5d52e686
- question SHA: 0b3e134e1a56f95bacc0eba132e277f77a86f7faeb7a1263be0df176b9cc7761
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "分別考虑應對訂單集中的容量措施和應對 AZ-a 停止的可用性措施。",
      "explanation": "容量和故障範圍是不同的目的。"
    },
    {
      "id": "B",
      "text": "只要增加計算能力，即使把所有計算資源放在 AZ-a，也能在 AZ-a 停止期間繼續接收訂單。",
      "explanation": "即使增加同一 AZ 的計算資源，AZ-a 停止期間也沒有可用的計算資源。"
    },
    {
      "id": "C",
      "text": "部署到多個 AZ 后，無需考虑增加的運維負擔或費用。",
      "explanation": "還必須比較部署到多個 AZ 后增加的資源、運維負擔和費用。"
    },
    {
      "id": "D",
      "text": "按配置确認容量不足风险，以及 AZ-a 停止時仍能接收訂單的條件。",
      "explanation": "分別評估負載集中和 AZ 停止，可以比較各配置能持續接收訂單的程度。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cloud-112",
  "objectiveId": "cloud-4",
  "prompt": "運营团队正在研究一种配置，用于應對促销期間訂單集中，並在 AZ-a 停止時繼續接收訂單。请選擇两項關于此要求的錯誤說明。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS：可靠性支柱",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "區分負載與故障",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

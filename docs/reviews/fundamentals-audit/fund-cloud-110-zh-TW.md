## fund-cloud-110
- locale: zh-TW
- revision: 3
- correct: A
- asset SHA: 3e440681e094e65f4716236866bae2b641be7cefb81041e81378926b5d52e686
- question SHA: 4f02f71c098d67acdd63cd654b507cc85db1e4b8fa37d0fc1505edd84fe7ce66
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "如果訂單網站停止運作，哪些使用者和業務會受到多大程度的影響，以及最多可以容忍停止運作幾分鐘或幾小時？",
      "explanation": "業務影響和可接受的停止時間會成為業務持續性的要求。"
    },
    {
      "id": "B",
      "text": "不論目標為何，是否都應將運算資源的數量增加到最大？",
      "explanation": "僅憑資源數量無法判斷所需的處理能力或故障範圍。"
    },
    {
      "id": "C",
      "text": "既然使用雲端服務，是否就不確認停止運作造成的業務影響和可接受的停止時間？",
      "explanation": "即使使用雲端服務，也必須確認業務影響和可接受的停止時間。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cloud-110",
  "objectiveId": "cloud-4",
  "prompt": "營運團隊正在重新檢視系統架構，以因應訂單網站停止運作的情況。在比較候選方案之前，請選出一個應向業務方確認的問題。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS：可靠性支柱",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "可用性判斷",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

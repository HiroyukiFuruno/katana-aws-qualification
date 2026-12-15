## fund-cloud-108
- locale: zh-TW
- revision: 3
- correct: A,B
- asset SHA: 3e440681e094e65f4716236866bae2b641be7cefb81041e81378926b5d52e686
- question SHA: 130e6a5d8531e6e0d2020ac350ffe7d58767acd66a9e106d05e77d3f2505c2b7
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
- condition-change: 条件変更: AZ数を変えても高可用性設計は複数AZ配置と依存サービスの分散を確認する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "一台服務器故障時，另一台有時可以作為應對。",
      "explanation": "發生單台服務器故障時，同一 AZ 中的另一台服務器可能仍然存在。"
    },
    {
      "id": "B",
      "text": "整個 AZ 發生故障時，两台都可能受到影響。",
      "explanation": "两台共享同一 AZ 的共同故障範圍。"
    },
    {
      "id": "C",
      "text": "只要有两台，AZ 故障的影響就一定會消失。",
      "explanation": "即使增加數量，AZ 的共同故障範圍仍然存在。"
    },
    {
      "id": "D",
      "text": "只增加 AZ，就會自動將數據複製到另一個 Region。",
      "explanation": "AZ 分布与 Region 間複製是不同的設置。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-108",
  "objectiveId": "cloud-3",
  "prompt": "訂單網站運維人員將两台承擔相同角色的 EC2 放在同一個可用區（AZ）中。请選擇两項正确說明，用于比較仅一台 EC2 故障与整個 AZ 停止的情況。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS：區域與可用區域",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "共同故障範圍",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

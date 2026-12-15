## fund-cloud-111
- locale: zh-TW
- revision: 4
- correct: A,B
- asset SHA: 3e440681e094e65f4716236866bae2b641be7cefb81041e81378926b5d52e686
- question SHA: 58a09d206524ed0e26ce27251b8e53956fabce4f8fd8467ba0c6c3d515eb28fa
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
- condition-change: 条件変更: data locality/法規制を変えてもRegion選定とAZ冗長化を別の要件として評価する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "方案 A 中 AZ A 的三台都將無法處理。",
      "explanation": "三台都部署在已停止的 AZ A 中。"
    },
    {
      "id": "B",
      "text": "方案 B 中 AZ B 的一台會保留；應确認剩餘一台能否處理所需的訂單量。",
      "explanation": "仅知道剩餘數量，無法判断是否满足訂單接收所需的處理能力。"
    },
    {
      "id": "C",
      "text": "方案 A 的台數較多，所以至少會保留一台。",
      "explanation": "同一 AZ 停止時三台都會受到影響。"
    },
    {
      "id": "D",
      "text": "方案 B 保留一台，所以無需确認所需處理量。",
      "explanation": "仅保留一台並不能保證處理能力。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-111",
  "objectiveId": "cloud-4",
  "prompt": "訂單接收運維人員比較两种部署：方案 A 在 AZ A 放置三台執行相同處理且性能相同的 EC2，方案 B 在 AZ A 和 AZ B 各放置一台。AZ A 整體停止而 AZ B 正常時，请選擇两項關于停止后剩餘計算資源及繼續接收訂單所需确認的正确說明。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS：區域與可用區域",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "執行個體數量與部署位置的比較",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

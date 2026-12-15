## fundamentals.cloud-concepts.checkpoint.tradeoffs.v1
- locale: zh-TW
- revision: 3
- correct: A,B
- asset SHA: 3e440681e094e65f4716236866bae2b641be7cefb81041e81378926b5d52e686
- question SHA: 95055ba7bebb806d7922bd714d4f4fd2200594f107826065cf5ee34424e046e9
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.tradeoffs.v1",
  "sectionId": "tradeoffs",
  "objectiveId": "cloud-4",
  "prompt": "訂單匯總運維团队每天繼續執行常规匯總，同時應對月末 1 小時內處理量增加的情況。即使一個可用區（AZ）停止，也必須繼續进行常规匯總。為比較兼顾成本和连續性的配置，请選擇應首先考虑的两項。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "比較针對月末高負載時段临時增加計算容量的方案。",
      "explanation": "按增加的處理量和時段增加容量，可以避免平時運行多餘容量。"
    },
    {
      "id": "B",
      "text": "比較部署到多個 AZ 的成本，以及一個 AZ 停止后是否還能處理常规處理量。",
      "explanation": "即使部署到多個 AZ，也要确認剩餘 AZ 的容量能否繼續进行常规匯總。"
    },
    {
      "id": "C",
      "text": "忽略可用性要求，選擇最便宜的單一 AZ。",
      "explanation": "只看成本而忽略要求，無法满足必要的连續性。"
    },
    {
      "id": "D",
      "text": "不考虑高負載時段，固定使用最大容量。",
      "explanation": "固定為峰值容量無法評估負載与成本之間的权衡。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "AWS：區域與可用區域",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "分別比較負載、故障與成本",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```

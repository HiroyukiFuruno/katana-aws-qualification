## fundamentals.cloud-concepts.checkpoint.regions-az.v1
- locale: zh-TW
- revision: 3
- correct: C
- asset SHA: 3e440681e094e65f4716236866bae2b641be7cefb81041e81378926b5d52e686
- question SHA: aac477d5b5ee54b604b3fd2d92532ae74f0d0af43f41cc02a32752079231a58f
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: Region障害対策なら複数Regionも検討し、AZ冗長化だけで全障害範囲を覆えるとはしない。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.regions-az.v1",
  "sectionId": "regions-az",
  "objectiveId": "cloud-3",
  "prompt": "訂單網站運維人員重新考虑部署方式，希望即使同一可用區（AZ）中的 EC2 全部停止，其他位置仍有用于處理的 EC2。请選擇一种能將 EC2 与該 AZ 的故障範圍分離的配置。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "C",
      "text": "在同一 Region 的另一個 AZ 中部署能夠執行相同處理的 EC2。",
      "explanation": "將處理目标放在另一個 AZ，可以應對一個 AZ 停止导致所有處理用 EC2 丢失的情況。要持續運行訂單網站，還需确認通信路径、依赖項和剩餘處理能力。"
    },
    {
      "id": "A",
      "text": "在同一 AZ 中再增加實例。",
      "explanation": "即使增加數量，同一 AZ 的共同故障範圍仍然存在。"
    },
    {
      "id": "B",
      "text": "增大同一實例的 CPU。",
      "explanation": "容量变更不能將實例与 AZ 故障分離。"
    },
    {
      "id": "D",
      "text": "保持 EC2 部署不变，只更改管理界面显示的名称。",
      "explanation": "更改管理名称不會改变 EC2 所在的 AZ。"
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS：區域與可用區域",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "使用 Region 與 AZ 分隔故障範圍",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```

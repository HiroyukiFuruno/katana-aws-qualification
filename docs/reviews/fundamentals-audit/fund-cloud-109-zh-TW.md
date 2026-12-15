## fund-cloud-109
- locale: zh-TW
- revision: 3
- correct: C,D
- asset SHA: 3e440681e094e65f4716236866bae2b641be7cefb81041e81378926b5d52e686
- question SHA: 15ac5657bc3879dd31e8e5503f0ecebade1c4f8801b33de7d1327aecdbda208a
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
- condition-change: 条件変更: 障害範囲をAZからRegionへ変えても、AZ冗長化だけではRegion障害を解決しない。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "確認 AZ-a 停止後，是否能將通訊切換到 AZ-b 中剩餘的處理目標。",
      "explanation": "不僅要保留處理目標，還需要確認 AZ-a 停止後，存在能夠連到 AZ-b 中處理目標的通訊路徑。"
    },
    {
      "id": "B",
      "text": "即使 AZ-a 停止，也要確認剩餘的處理目標是否能連到所需的資料存放區。",
      "explanation": "如果無法使用相依的資料存放區，就無法繼續處理。"
    },
    {
      "id": "C",
      "text": "因為處理已分散到兩個 AZ，所以不確認 AZ-b 中剩餘資源的處理能力。",
      "explanation": "即使 AZ-b 中仍有資源，也必須驗證其是否能處理所需的處理量。"
    },
    {
      "id": "D",
      "text": "因為處理已分散到多個 AZ，所以到其他 Region 的資料複製也已完成。",
      "explanation": "將資源部署到多個 AZ 並不表示已完成到其他 Region 的資料複製。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-109",
  "objectiveId": "cloud-3",
  "prompt": "營運團隊會在將訂單處理分散到 AZ-a 和 AZ-b 後，確認即使 AZ-a 停止，服務是否仍能繼續。請選出兩項錯誤的判斷。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS：區域與可用區",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "分散後的確認",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

## fund-cloud-002
- locale: zh-TW
- revision: 4
- correct: B
- asset SHA: 3e440681e094e65f4716236866bae2b641be7cefb81041e81378926b5d52e686
- question SHA: 1c67117320c2382230f31d53956c3832f93610f154de2f882d5fddbfd051d764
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
- condition-change: 条件変更: Regionを変えてもAZはRegion内の独立した場所であり、単一AZ障害対策とRegion選択を分ける。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "AZ 是一個 Region 內的独立位置，可用于分散故障影響。",
      "explanation": "即使在同一 Region 內，分開 AZ 也能分散單一 AZ 故障的影響。"
    },
    {
      "id": "B",
      "text": "一個 AZ 是匯集多個 Region 的地理單位。",
      "explanation": "一個 AZ 包含在一個 Region 內。"
    },
    {
      "id": "C",
      "text": "Region 是部署 AWS 資源的地理單位。",
      "explanation": "設計人員根據地理要求選擇 Region，再考虑在其中部署到各 AZ。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-002",
  "objectiveId": "cloud-3",
  "prompt": "正在考虑 EC2 部署的設計人員正在确認 AWS Region 与可用區（AZ）的關係。请選擇一項關于這种關係的錯誤說明。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "regions-az",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS：區域與可用區域",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Region 與 AZ",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

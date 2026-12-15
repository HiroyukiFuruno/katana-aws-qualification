## fund-cloud-002
- locale: ja
- revision: 4
- correct: B
- asset SHA: 066d46e8e0ab1d5a32afdd0ccf354a67ba3623835415ec9c23c65d43d9301688
- question SHA: a70f734da9346de591d4ac2e852b6f5cbac40d5f5bc2833e3b21f8dd3c51e6a3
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "AZは、1つのリージョン内の独立した場所で、障害の影響を分けるために利用できる。",
      "explanation": "同じリージョン内でも、AZを分けることで単一AZの障害の影響を分けられます。"
    },
    {
      "id": "B",
      "text": "1つのAZは複数のリージョンをまとめた地理的単位である。",
      "explanation": "1つのAZは1つのリージョンに含まれます。"
    },
    {
      "id": "C",
      "text": "リージョンは、AWSのリソースを配置する地理的な単位である。",
      "explanation": "設計担当者は地理的な要件に合わせてリージョンを選び、その中でAZへの配置を検討します。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-002",
  "objectiveId": "cloud-3",
  "prompt": "EC2の配置を検討している設計担当者が、AWSのリージョンとアベイラビリティーゾーン（AZ）の関係を確認しています。この関係について、誤っている説明を1つ選んでください。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "regions-az",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Regions and Availability Zones",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "RegionとAZ",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

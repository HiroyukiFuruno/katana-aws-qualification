## fund-cloud-108
- locale: ja
- revision: 3
- correct: A,B
- asset SHA: 066d46e8e0ab1d5a32afdd0ccf354a67ba3623835415ec9c23c65d43d9301688
- question SHA: 0b09c0e873a9b8eb53f637ba2836fbf69a50d4cd2fdba919339feae3c658e587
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "一方のサーバー故障には、もう一方が備えになる場合がある。",
      "explanation": "単一サーバー障害では同じAZ内の別サーバーが残る場合があります。"
    },
    {
      "id": "B",
      "text": "AZ全体の障害では、2台とも影響を受ける場合がある。",
      "explanation": "同じAZの共通障害範囲を共有しています。"
    },
    {
      "id": "C",
      "text": "2台あればAZ障害の影響は必ずなくなる。",
      "explanation": "台数を増やしてもAZ共通の障害範囲は残ります。"
    },
    {
      "id": "D",
      "text": "AZを増やすだけで別Regionへデータが自動複製される。",
      "explanation": "AZ分散とRegion間複製は別の設定です。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-108",
  "objectiveId": "cloud-3",
  "prompt": "注文サイトの運用担当者は、同じ役割を持つEC2を、同じアベイラビリティーゾーン（AZ）に2台配置しています。EC2が1台だけ故障した場合と、そのAZ全体が停止した場合を比較する説明として、正しいものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Regions and Availability Zones",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "共通の障害範囲",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

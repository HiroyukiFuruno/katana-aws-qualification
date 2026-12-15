## fundamentals.cloud-concepts.checkpoint.regions-az.v1
- locale: ja
- revision: 3
- correct: C
- asset SHA: 066d46e8e0ab1d5a32afdd0ccf354a67ba3623835415ec9c23c65d43d9301688
- question SHA: 28f920a062a86bae72718f118f1d417f0f940f810e9e9918021d3126cb8c26e9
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.regions-az.v1",
  "sectionId": "regions-az",
  "objectiveId": "cloud-3",
  "prompt": "注文サイトの運用担当者は、同じアベイラビリティーゾーン（AZ）にあるEC2がすべて停止しても、別の場所に処理用のEC2が残るよう配置を見直します。このAZの障害範囲からEC2を分離できる構成を1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "C",
      "text": "同じリージョン内の別のAZに、同じ処理を行えるEC2を配置する。",
      "explanation": "別のAZに処理先を置くと、一方のAZの停止で処理用EC2がすべて失われる事態に備えられます。注文サイトの継続には、通信経路、依存先、残った処理能力も確認します。"
    },
    {
      "id": "A",
      "text": "同じAZにさらにインスタンスを追加する",
      "explanation": "台数を増やしても同じAZの共通障害範囲は残ります。"
    },
    {
      "id": "B",
      "text": "同じインスタンスのCPUを大きくする",
      "explanation": "容量変更はAZ障害の分離になりません。"
    },
    {
      "id": "D",
      "text": "EC2の配置はそのままに、管理画面に表示する名前を変更する。",
      "explanation": "管理上の名前を変えても、EC2が配置されているAZは変わりません。"
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS: Regions and Availability Zones",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "RegionとAZで障害の範囲を分ける",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```

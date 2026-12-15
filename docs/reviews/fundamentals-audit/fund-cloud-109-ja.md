## fund-cloud-109
- locale: ja
- revision: 3
- correct: C,D
- asset SHA: 066d46e8e0ab1d5a32afdd0ccf354a67ba3623835415ec9c23c65d43d9301688
- question SHA: 2a0a0a21d0bf14913cc522812ed278ae171e87ffdf7b31df9440b6bd59e09d74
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "AZ-a停止後に、AZ-bに残る処理先へ通信を切り替えられるか確認する。",
      "explanation": "処理を残すだけでなく、AZ-a停止後にAZ-bの処理先へ到達できる通信経路が必要です。"
    },
    {
      "id": "B",
      "text": "AZ-a停止後も、残った処理先から必要なデータストアへ到達できるか確認する。",
      "explanation": "依存するデータストアを利用できなければ、処理を継続できません。"
    },
    {
      "id": "C",
      "text": "処理を2つのAZに分けたので、AZ-bに残る資源の処理能力は確認しない。",
      "explanation": "AZ-bに資源が残っても、必要な処理量を扱えるか検証する必要があります。"
    },
    {
      "id": "D",
      "text": "複数AZに分けたので、別リージョンへのデータ複製も完了している。",
      "explanation": "複数AZへの配置は、別リージョンへのデータ複製を意味しません。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-109",
  "objectiveId": "cloud-3",
  "prompt": "運用チームは、注文処理をAZ-aとAZ-bへ分散した後、AZ-aが停止してもサービスを続けられるか確認します。誤っている判断を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Regions and Availability Zones",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "分散後の確認",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

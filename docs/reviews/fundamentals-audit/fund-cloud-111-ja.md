## fund-cloud-111
- locale: ja
- revision: 4
- correct: A,B
- asset SHA: 066d46e8e0ab1d5a32afdd0ccf354a67ba3623835415ec9c23c65d43d9301688
- question SHA: b64668f565cb76d72a984b00b97a760d0e3f548872e04856b9fac6d72a8bd669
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "案AではAZ Aの3台がすべて処理できなくなる。",
      "explanation": "3台とも停止したAZ Aに配置されています。"
    },
    {
      "id": "B",
      "text": "案BではAZ Bの1台が残る。残った1台で必要な注文処理量を扱えるかを確認する。",
      "explanation": "残る台数だけでは、注文受付に必要な処理能力を満たすか判断できません。"
    },
    {
      "id": "C",
      "text": "案Aは台数が多いので少なくとも1台が残る。",
      "explanation": "同じAZの停止では3台すべてが影響を受けます。"
    },
    {
      "id": "D",
      "text": "案Bは1台残るので必要処理量の確認は不要である。",
      "explanation": "1台の残存だけでは処理能力を保証しません。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-111",
  "objectiveId": "cloud-4",
  "prompt": "注文受付の運用担当者は、同じ性能で同じ処理を行うEC2を、案AではAZ Aに3台、案BではAZ AとAZ Bに1台ずつ配置します。AZ A全体が停止し、AZ Bは正常です。停止直後に残る計算資源と、注文受付を継続するための確認について、正しい説明を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Regions and Availability Zones",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "台数と配置の比較",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

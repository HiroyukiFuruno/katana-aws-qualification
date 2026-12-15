## fundamentals.cloud-concepts.checkpoint.tradeoffs.v1
- locale: ja
- revision: 3
- correct: A,B
- asset SHA: 066d46e8e0ab1d5a32afdd0ccf354a67ba3623835415ec9c23c65d43d9301688
- question SHA: 5f449489a8ff5ea934951a5a894a93c2accf0f48178e9d15a9ad784c50ab2ee2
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.tradeoffs.v1",
  "sectionId": "tradeoffs",
  "objectiveId": "cloud-4",
  "prompt": "注文集計の運用チームは、通常の集計を毎日続けながら、月末の1時間に処理量が増える場合に備えます。1つのアベイラビリティーゾーン（AZ）が停止しても通常の集計を続ける必要があります。費用と継続性を両立する構成を比較するために、最初に検討すべきものを2つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "月末の高負荷の時間帯に合わせて、計算容量を一時的に増やす案を比較する。",
      "explanation": "増える処理量と時間帯に合わせて容量を増やせば、平常時に余分な容量を稼働させずに済みます。"
    },
    {
      "id": "B",
      "text": "複数AZに配置する費用と、1つのAZが停止した後に通常の処理量をこなせるかを比較する。",
      "explanation": "複数のAZに配置した場合も、残るAZの容量で通常の集計を続けられるか確認します。"
    },
    {
      "id": "C",
      "text": "可用性要件を無視して最安の単一AZを選ぶ",
      "explanation": "費用だけで要件を無視すると、必要な継続性を満たせません。"
    },
    {
      "id": "D",
      "text": "高負荷の時間に関係なく最大容量を固定する",
      "explanation": "ピーク固定だけでは負荷と費用のトレードオフを評価できません。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "AWS: Regions and Availability Zones",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "負荷・障害・費用を分けて比較する",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```

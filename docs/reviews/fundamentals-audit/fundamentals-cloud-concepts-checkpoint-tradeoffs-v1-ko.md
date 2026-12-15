## fundamentals.cloud-concepts.checkpoint.tradeoffs.v1
- locale: ko
- revision: 3
- correct: A,B
- asset SHA: 982ee43bbd5c823431b5452d0744aba4546540c19a5dc5b2e13ef594f0332319
- question SHA: bdab2b1c892c10f9d5b8f1e9ef6cecf0b8242668aceb0ee76538ecc080ce1f46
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.tradeoffs.v1",
  "sectionId": "tradeoffs",
  "objectiveId": "cloud-4",
  "prompt": "주문 집계 운영 팀은 일반 집계를 매일 계속하면서 월말 1시간 동안 처리량이 증가하는 경우에 대비합니다. 하나의 가용 영역(AZ)이 중지되어도 일반 집계를 계속해야 합니다. 비용과 지속 가능성을 함께 충족하는 구성을 비교하기 위해 먼저 검토할 것을 두 개 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "월말 고부하 시간대에 맞춰 컴퓨팅 용량을 일시적으로 늘리는 방안을 비교한다.",
      "explanation": "증가하는 처리량과 시간대에 맞춰 용량을 늘리면 평소에 불필요한 용량을 실행하지 않아도 됩니다."
    },
    {
      "id": "B",
      "text": "여러 AZ에 배치하는 비용과 한 AZ가 중지된 후에도 일반 처리량을 처리할 수 있는지를 비교한다.",
      "explanation": "여러 AZ에 배치하더라도 남은 AZ의 용량으로 일반 집계를 계속할 수 있는지 확인해야 합니다."
    },
    {
      "id": "C",
      "text": "가용성 요구 사항을 무시하고 가장 저렴한 단일 AZ를 선택한다.",
      "explanation": "비용만 고려해 요구 사항을 무시하면 필요한 지속 가능성을 충족하지 못합니다."
    },
    {
      "id": "D",
      "text": "고부하 시간과 관계없이 최대 용량을 고정한다.",
      "explanation": "피크 용량을 고정하는 것만으로는 부하와 비용의 트레이드오프를 평가할 수 없습니다."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "AWS: 리전 및 가용 영역",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "부하, 장애 및 비용을 나누어 비교하기",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```

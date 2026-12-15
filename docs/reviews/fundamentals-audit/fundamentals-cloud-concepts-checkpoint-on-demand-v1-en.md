## fundamentals.cloud-concepts.checkpoint.on-demand.v1
- locale: en
- revision: 3
- correct: A
- asset SHA: 9d118a19d75f26382c9f4f2d5695ee8087b679f6be381f91aab4dee378001269
- question SHA: 7c214f3ad908466f0ad99dc90f1ed8fc608b329337ef23ec2499c4c61dff85d9
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/=>https://aws.amazon.com/jp/ec2/pricing/on-demand/|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html=>https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 需要が長期間一定なら購入形態比較が必要だが、需要変動時の従量利用は初期費用を抑える選択肢になる。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.on-demand.v1",
  "sectionId": "on-demand",
  "objectiveId": "cloud-1",
  "prompt": "An operations manager for an accounting system runs the same number of on-demand EC2 instances every day to match the month-end peak. The order-processing workload is small during normal periods, but enough instances are needed at month-end. Choose one way to reduce usage-based costs while continuing the aggregation.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Measure the workload during normal periods and at month-end, run only the required number of instances during normal periods, and increase the number before the month-end aggregation.",
      "explanation": "Adjusting capacity to the workload for each period reduces unnecessary operation during normal periods while keeping enough instances for month-end."
    },
    {
      "id": "B",
      "text": "Run the number of instances needed at month-end during normal periods as well.",
      "explanation": "Running the peak number of instances during normal periods continues to incur charges for unnecessary instances."
    },
    {
      "id": "C",
      "text": "Without measuring the workload, change every EC2 instance to a larger instance type.",
      "explanation": "Merely changing to larger instance types does not evaluate how many instances or how much capacity is needed during normal periods and at month-end."
    },
    {
      "id": "D",
      "text": "Run the same number of instances during normal and peak periods, assuming that lower CPU utilization will lower the instance charges.",
      "explanation": "On-demand EC2 instance charges do not decrease merely because CPU utilization is low."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS: Six advantages of cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Provision when needed and reassess the required amount",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```

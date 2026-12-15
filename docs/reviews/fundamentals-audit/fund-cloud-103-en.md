## fund-cloud-103
- locale: en
- revision: 3
- correct: A,B
- asset SHA: 9d118a19d75f26382c9f4f2d5695ee8087b679f6be381f91aab4dee378001269
- question SHA: 3fb7d478a0627d7b2b2748127a0740bc0ac15a5980b1651936a8e3181f7ae62a
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: workloadを別サービスへ変えても、初期費用/運用費用と需要変動の比較を分離する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Measure normal usage and start with a configuration that can increase to the required capacity before month-end.",
      "explanation": "Determine normal capacity from measurements and make it possible to increase the number of instances for month-end."
    },
    {
      "id": "B",
      "text": "Reduce the additional compute resources after aggregation finishes.",
      "explanation": "This reduces unnecessary operation during low-load periods."
    },
    {
      "id": "C",
      "text": "Always run all resources at their maximum amount.",
      "explanation": "Keeping the maximum amount running at all times does not reflect workload variation in the cost."
    },
    {
      "id": "D",
      "text": "Do not check the conditions or limits for automatic adjustment.",
      "explanation": "Automation also requires its conditions and limits to be checked."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-103",
  "objectiveId": "cloud-1",
  "prompt": "An order-system operations team is reviewing compute resources because order aggregation increases only at month-end. Choose two ways to secure month-end processing capacity without running excess compute resources during normal periods.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "on-demand",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Six advantages of cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "Load that increases only at the end of the month",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

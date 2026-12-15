## fundamentals.cloud-concepts.checkpoint.on-demand.v1
- locale: zh-CN
- revision: 3
- correct: A
- asset SHA: 7dd68a6e878de6bb30eb344bd0e186c85c393e8e0a3fe1d07ae43960a44b042f
- question SHA: 3a708a0f40e022cf331327ae7bbb8fba54746aff5b38bc3abb9125ce1c02a383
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.on-demand.v1",
  "sectionId": "on-demand",
  "objectiveId": "cloud-1",
  "prompt": "财务系统运维人员每天都按月末峰值运行相同数量的按需 EC2 实例用于汇总。平时订单汇总处理量较少，但月末需要足够的实例应对峰值。请选择一种在继续汇总的同时降低按运行时间计费的方法。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "测量平时和月末的处理量，平时只运行所需数量，并在月末汇总前增加数量。",
      "explanation": "按不同时期的处理量调整，可以确保月末所需数量，同时减少平时多余的运行。"
    },
    {
      "id": "B",
      "text": "平时也持续运行月末所需的数量。",
      "explanation": "平时也运行与峰值相同的数量，会持续产生多余实例的使用费。"
    },
    {
      "id": "C",
      "text": "不测量处理量，把所有 EC2 都更换为更大的实例类型。",
      "explanation": "仅更换为更大的实例类型，无法评估平时和月末所需的数量及费用。"
    },
    {
      "id": "D",
      "text": "平时也运行与峰值相同的数量，认为 CPU 使用率降低后实例使用费也会降低。",
      "explanation": "按需 EC2 的实例使用费不会仅因 CPU 使用率低而降低。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS：云计算的六大优势",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "在需要时配置，并重新评估所需容量",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```

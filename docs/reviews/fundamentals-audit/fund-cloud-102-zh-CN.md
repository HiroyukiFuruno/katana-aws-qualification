## fund-cloud-102
- locale: zh-CN
- revision: 3
- correct: B
- asset SHA: 7dd68a6e878de6bb30eb344bd0e186c85c393e8e0a3fe1d07ae43960a44b042f
- question SHA: 797bf7db4e5b81ae3f8fed860dc810c60c7a357a42baf387b344a9af7962644b
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html=>https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 利用量を事前確定できる場合でもcapacity planningの意味は変わるが、cloudの可変支出との比較軸は維持。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "确认保留的磁盘和存储数据的费用。",
      "explanation": "停止计算资源后，存储资源仍可能继续产生费用。"
    },
    {
      "id": "B",
      "text": "既然停止了实例，保留的 EBS 卷也不会产生费用。",
      "explanation": "按需 EC2 实例使用费在停止后不再产生，但保留的 EBS 卷仍会继续产生费用。"
    },
    {
      "id": "C",
      "text": "区分重新启动所需的数据和不需要的资源。",
      "explanation": "确认保留目的，整理费用和重新启动要求。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-102",
  "objectiveId": "cloud-1",
  "prompt": "运维人员停止了用于夜间批处理的按需 EC2 实例。为了日后重新启动，保留了存储结果数据的 EBS 卷。请选择一项关于停止后的费用和为重新启动准备的资源管理的错误判断。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "on-demand",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS：云计算的六大优势",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "停止后仍会产生的费用",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

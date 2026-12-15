## fund-cloud-102
- locale: en
- revision: 3
- correct: B
- asset SHA: 9d118a19d75f26382c9f4f2d5695ee8087b679f6be381f91aab4dee378001269
- question SHA: 0e64e5dec9a5a7fd40997a410915763217ba2db8784995fdbd303214ce0091e2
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Check the charges for the disk and stored data that were retained.",
      "explanation": "Charges for storage resources may remain even after compute is stopped."
    },
    {
      "id": "B",
      "text": "Because the instance was stopped, the retained EBS volume will not incur any charges either.",
      "explanation": "On-demand EC2 instance charges stop when the instance is stopped, but a retained EBS volume continues to incur charges."
    },
    {
      "id": "C",
      "text": "Separate the data needed for a restart from resources that are not needed.",
      "explanation": "Confirm the retention purpose and organize the cost and restart requirements."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-102",
  "objectiveId": "cloud-1",
  "prompt": "An operator stops an on-demand EC2 instance used for a nightly batch. The operator keeps the EBS volume containing the result data so the batch can be restarted later. Choose one incorrect judgment about costs after stopping the instance and managing resources for a restart.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "on-demand",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Six advantages of cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "Costs remaining after stopping",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

## fund-cloud-001
- locale: en
- revision: 4
- correct: B
- asset SHA: 9d118a19d75f26382c9f4f2d5695ee8087b679f6be381f91aab4dee378001269
- question SHA: 818e626f1bf14d8785b434aa6f5bc716329895c495da542737901e9e751a1e88
- source URLs: https://aws.amazon.com/compliance/shared-responsibility-model/
- AWS URL: https://aws.amazon.com/compliance/shared-responsibility-model/
- display URL: https://aws.amazon.com/compliance/shared-responsibility-model/
- display sources: https://aws.amazon.com/compliance/shared-responsibility-model/=>https://aws.amazon.com/compliance/shared-responsibility-model/
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: managed serviceを変えても、AWS側の基盤責任と利用者側の設定/データ責任の境界を確認する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "The public exposure of data configured by the user.",
      "explanation": "The user configures the data's public exposure."
    },
    {
      "id": "B",
      "text": "Physical security management of AWS facilities.",
      "explanation": "This is a responsibility for the physical infrastructure managed by AWS."
    },
    {
      "id": "C",
      "text": "Updating the EC2 guest operating system installed by the user.",
      "explanation": "The user manages the EC2 guest operating system."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-001",
  "objectiveId": "cloud-2",
  "prompt": "A team running its business application on EC2 is confirming who handles incident response and maintenance. Under the shared responsibility model with AWS, choose one responsibility handled by AWS.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Shared Responsibility Model",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "Shared responsibility",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

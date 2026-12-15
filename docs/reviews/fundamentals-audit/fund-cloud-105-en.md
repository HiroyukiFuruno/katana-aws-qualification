## fund-cloud-105
- locale: en
- revision: 3
- correct: C
- asset SHA: 9d118a19d75f26382c9f4f2d5695ee8087b679f6be381f91aab4dee378001269
- question SHA: d7e209ca75114938ee5c213affc8b4b1e4fdc3da418d08dd58cf9aaf28c93649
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
- condition-change: 条件変更: EC2から別計算サービスへ変えても、OS等の管理範囲はサービスに応じて再確認し、全責任移転とはしない。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "The user plans the update and verifies the application's operation.",
      "explanation": "The guest operating system is managed by the user."
    },
    {
      "id": "B",
      "text": "Physical-facility security measures and guest-OS updates belong to different responsibility layers.",
      "explanation": "AWS handles the physical infrastructure, while the user handles the guest operating system."
    },
    {
      "id": "C",
      "text": "Because EC2 runs on AWS, it is acceptable to leave guest-OS updates to AWS.",
      "explanation": "The organization using EC2 must plan and apply security updates to the guest operating system."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cloud-105",
  "objectiveId": "cloud-2",
  "prompt": "An application operator decides that a security update is needed for the guest operating system of an EC2 instance managed by the organization. Choose one incorrect judgment about proceeding with the update under the shared responsibility model with AWS.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Shared Responsibility Model",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "EC2 OS Updates",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

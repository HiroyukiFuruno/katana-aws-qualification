## fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1
- locale: en
- revision: 3
- correct: B
- asset SHA: 9d118a19d75f26382c9f4f2d5695ee8087b679f6be381f91aab4dee378001269
- question SHA: add2b34a49246ee0f558857b09d4a68ea69b94f361938cc5066b783243887a26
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: EC2/S3等サービスを変えても、AWS基盤と利用者設定・データの責任分担はサービスモデルに応じて確認する。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1",
  "sectionId": "shared-responsibility",
  "objectiveId": "cloud-2",
  "prompt": "An operator of an internal application finds a vulnerability in a dependency library of an application they installed on EC2. Based on the division of responsibility with AWS, choose one appropriate action for the operator.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "Plan the library update within the organization and verify the application's operation after the update.",
      "explanation": "The EC2 user is responsible for applications they install and their dependency libraries, including updating them."
    },
    {
      "id": "A",
      "text": "Wait for AWS to update the application's dependency library.",
      "explanation": "Responsibility for maintaining a dependency library does not automatically transfer to AWS."
    },
    {
      "id": "C",
      "text": "Because responsibility is shared, do not assign anyone to perform the update.",
      "explanation": "Shared responsibility does not mean leaving ownership unclear."
    },
    {
      "id": "D",
      "text": "Ask the physical data center to patch the application.",
      "explanation": "Protecting physical facilities and updating an application on EC2 are responsibilities at different layers."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS: Shared Responsibility Model",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "What AWS manages and what you must protect",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```

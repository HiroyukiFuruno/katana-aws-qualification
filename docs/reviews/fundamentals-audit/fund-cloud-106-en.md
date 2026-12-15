## fund-cloud-106
- locale: en
- revision: 3
- correct: C,D
- asset SHA: 9d118a19d75f26382c9f4f2d5695ee8087b679f6be381f91aab4dee378001269
- question SHA: 148fcf0bd43b2178eaa1e71e534d9cef924e3cf23bb24e1e118c04a3fb3308b9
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
- condition-change: 条件変更: S3等へ変えても暗号化設定/アクセス権など利用者設定責任は残る。
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "The scope managed by the customer varies depending on the services used.",
      "explanation": "The layers managed by AWS and the layers managed by the customer differ by service."
    },
    {
      "id": "B",
      "text": "The customer is responsible for checking who can access the data stored in S3.",
      "explanation": "Data permissions are the customer's responsibility."
    },
    {
      "id": "C",
      "text": "With a managed service, the customer no longer needs to configure any security settings.",
      "explanation": "Responsibility for the data and access permissions remains with the customer."
    },
    {
      "id": "D",
      "text": "AWS is responsible for both updating the EC2 guest OS and managing access to and from AWS facilities.",
      "explanation": "The customer is responsible for the EC2 guest OS, while AWS is responsible for securing its physical facilities."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-106",
  "objectiveId": "cloud-2",
  "prompt": "A team using data stored in S3 and an application running on EC2 is reviewing the respective responsibilities of AWS and the customer. Regarding the shared responsibility model, select the two incorrect statements.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Shared Responsibility Model",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "Responsibilities That Remain Even with Managed Services",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

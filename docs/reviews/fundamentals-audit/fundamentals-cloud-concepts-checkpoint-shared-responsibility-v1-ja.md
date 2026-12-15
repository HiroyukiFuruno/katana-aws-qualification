## fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1
- locale: ja
- revision: 3
- correct: B
- asset SHA: 066d46e8e0ab1d5a32afdd0ccf354a67ba3623835415ec9c23c65d43d9301688
- question SHA: c6cfff268e4dcbbecc2ce28ebc0bfa6b841f0a6b51da7776af8ce5725f289cab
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1",
  "sectionId": "shared-responsibility",
  "objectiveId": "cloud-2",
  "prompt": "社内アプリケーションの運用担当者が、EC2に自分たちで導入したアプリケーションの依存ライブラリに脆弱性を見つけました。AWSとの責任分担を踏まえた運用担当者の行動として、適切なものを1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "自社でライブラリの更新を計画し、更新後にアプリケーションの動作を確認する。",
      "explanation": "EC2の利用者が導入したアプリケーションとその依存ライブラリは、利用者が更新します。"
    },
    {
      "id": "A",
      "text": "AWSがアプリの依存ライブラリを更新するまで待つ",
      "explanation": "依存ライブラリの保守責任はAWSへ自動移転しません。"
    },
    {
      "id": "C",
      "text": "責任共有なので更新担当を決めない",
      "explanation": "責任共有は担当を曖昧にすることではありません。"
    },
    {
      "id": "D",
      "text": "物理データセンターへアプリのパッチを依頼する",
      "explanation": "物理施設の保護とEC2上のアプリ更新は別の層です。"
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
  "title": "AWSに任せる範囲と、自分で守る範囲",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```

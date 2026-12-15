## fund-cloud-105
- locale: ja
- revision: 3
- correct: C
- asset SHA: 066d46e8e0ab1d5a32afdd0ccf354a67ba3623835415ec9c23c65d43d9301688
- question SHA: 878e6a7f2079584a8fff5cc910f7225f17c4cc7e8c38dda906be2fe9d37149ef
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "利用者側で更新計画と動作確認を行う。",
      "explanation": "ゲストOSは利用者の管理対象です。"
    },
    {
      "id": "B",
      "text": "物理施設の安全対策とゲストOS更新は担当層が異なる。",
      "explanation": "物理基盤はAWS、ゲストOSは利用者が担当します。"
    },
    {
      "id": "C",
      "text": "EC2はAWS上で動くため、ゲストOSの更新もAWSに任せてよい。",
      "explanation": "EC2を利用する組織が、ゲストOSのセキュリティ更新を計画し、適用します。"
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cloud-105",
  "objectiveId": "cloud-2",
  "prompt": "業務アプリケーションの運用担当者は、自社で管理しているEC2のゲストOSに、セキュリティ更新が必要だと判断しました。更新作業を進めるうえで、AWSとの責任分担に照らして誤っている判断を1つ選んでください。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Shared Responsibility Model",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "EC2のOS更新",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```

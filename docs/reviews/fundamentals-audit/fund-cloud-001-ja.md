## fund-cloud-001
- locale: ja
- revision: 4
- correct: B
- asset SHA: 066d46e8e0ab1d5a32afdd0ccf354a67ba3623835415ec9c23c65d43d9301688
- question SHA: f93dbfc731d4aae52cc57779cdf509fd2e113665884021e2abff4109a1bd05cb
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "利用者が設定するデータの公開範囲。",
      "explanation": "データ公開範囲は利用者設定です。"
    },
    {
      "id": "B",
      "text": "AWS施設の物理的な安全管理。",
      "explanation": "AWSが管理する物理基盤の責任です。"
    },
    {
      "id": "C",
      "text": "利用者が導入したEC2ゲストOSの更新。",
      "explanation": "EC2ゲストOSは利用者側で管理します。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-001",
  "objectiveId": "cloud-2",
  "prompt": "自社の業務アプリケーションをEC2で運用するチームが、障害対応と保守の担当を確認しています。AWSとの責任分担において、AWSが担当するものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Shared Responsibility Model",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "責任共有",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
